(function () {
  'use strict';

  const CONFIG = window.REDEOI_CONFIG;
  const ASSETS = window.REDEOI_ASSETS;
  const STORAGE_KEY = 'redeoi_desk_cart_v1';

  const state = {
    currency: 'BRL',
    category: 'all',
    tag: 'all',
    search: '',
    sort: 'featured',
    desk: loadDesk(),
    lastProtocolText: ''
  };

  // Referências DOM
  const els = {
    marketTicker: document.getElementById('marketTicker'),
    currencyBtns: document.querySelectorAll('.currency-btn'),
    activeCurrencyLabel: document.getElementById('activeCurrencyLabel'),
    assetsGrid: document.getElementById('assetsGrid'),
    emptyState: document.getElementById('emptyState'),
    resultsCount: document.getElementById('resultsCount'),
    filterTabs: document.querySelectorAll('.filter-tab'),
    tagChips: document.querySelectorAll('.tag-chip'),
    catalogSearch: document.getElementById('catalogSearch'),
    catalogSort: document.getElementById('catalogSort'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    heroSearchForm: document.getElementById('heroSearchForm'),
    heroCategory: document.getElementById('heroCategory'),
    heroKeyword: document.getElementById('heroKeyword'),
    cartCount: document.getElementById('cartCount'),
    openDeskDrawer: document.getElementById('openDeskDrawer'),
    openDeskFooter: document.getElementById('openDeskFooter'),
    closeDeskDrawer: document.getElementById('closeDeskDrawer'),
    deskDrawer: document.getElementById('deskDrawer'),
    deskOverlay: document.getElementById('deskOverlay'),
    deskItemsList: document.getElementById('deskItemsList'),
    deskEmpty: document.getElementById('deskEmpty'),
    deskBrowseBtn: document.getElementById('deskBrowseBtn'),
    deskCheckoutForm: document.getElementById('deskCheckoutForm'),
    deskConfirmation: document.getElementById('deskConfirmation'),
    summaryCount: document.getElementById('summaryCount'),
    summaryTotalMain: document.getElementById('summaryTotalMain'),
    summaryTotalAlt: document.getElementById('summaryTotalAlt'),
    protocolNumber: document.getElementById('protocolNumber'),
    downloadProtocolBtn: document.getElementById('downloadProtocolBtn'),
    newDeskBtn: document.getElementById('newDeskBtn'),
    sendWhatsappDesk: document.getElementById('sendWhatsappDesk'),
    assetModal: document.getElementById('assetModal'),
    assetModalBody: document.getElementById('assetModalBody'),
    closeAssetModal: document.getElementById('closeAssetModal'),
    sellModal: document.getElementById('sellModal'),
    closeSellModal: document.getElementById('closeSellModal'),
    sellAssetForm: document.getElementById('sellAssetForm'),
    sellConfirmation: document.getElementById('sellConfirmation'),
    sellProtocolCode: document.getElementById('sellProtocolCode'),
    closeSellDone: document.getElementById('closeSellDone'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    mobileNav: document.getElementById('mobileNav'),
    toast: document.getElementById('toast'),
    currentYear: document.getElementById('currentYear')
  };

  function loadDesk() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveDesk() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.desk));
    } catch {
      // ignora restrição de armazenamento
    }
  }

  function formatMoney(brlAmount, currency = state.currency) {
    if (currency === 'USD') {
      const usd = brlAmount / CONFIG.usdRate;
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0
      }).format(usd);
    }
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0
    }).format(brlAmount);
  }

  function formatEUR(eurAmount) {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0
    }).format(eurAmount);
  }

  function formatAssetPrice(asset, qty = 1) {
    if (asset.priceMode === 'negotiable') {
      return {
        main: 'Valor a combinar',
        sub: asset.unitLabel || 'Sob consulta na mesa',
        modalSub: 'Cotação personalizada sob consulta na mesa'
      };
    }

    if (asset.priceMode === 'eur_from') {
      const totalEUR = (asset.priceEUR || 10000000) * qty;
      const millions = Math.round(totalEUR / 1000000);
      return {
        main: `A partir de € ${millions} milhões`,
        sub: qty > 1 ? `${qty} lotes • ${formatEUR(totalEUR)}` : asset.unitLabel,
        modalSub: `${formatEUR(totalEUR)} • ${asset.unitLabel}`
      };
    }

    const totalBRL = asset.priceBRL * qty;
    const altCurrency = state.currency === 'BRL' ? 'USD' : 'BRL';
    return {
      main: formatMoney(totalBRL, state.currency),
      sub: asset.unitLabel,
      modalSub: `${asset.unitLabel} (≈ ${formatMoney(totalBRL, altCurrency)})`
    };
  }

  function getSortPriceBRL(asset) {
    if (asset.priceMode === 'negotiable') return null;
    if (asset.priceMode === 'eur_from') return (asset.priceEUR || 10000000) * (CONFIG.eurRate || 6.25);
    return asset.priceBRL;
  }

  let toastTimer = null;
  function showToast(message) {
    els.toast.textContent = message;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 3000);
  }

  function renderTicker() {
    els.marketTicker.innerHTML = CONFIG.tickerItems
      .map(
        (item) => `
        <span class="ticker-item">
          <span class="ticker-item__label">${item.label}</span>
          <span class="ticker-item__value">${item.value}</span>
          <span class="ticker-item__delta ${item.up ? 'is-up' : 'is-down'}">${item.change}</span>
        </span>
      `
      )
      .join('');
  }

  function getFilteredAssets() {
    const query = state.search.trim().toLowerCase();

    let list = ASSETS.filter((asset) => {
      if (state.category !== 'all' && asset.category !== state.category) return false;
      if (state.tag !== 'all' && !asset.tags.includes(state.tag)) return false;
      if (query) {
        const haystack = [
          asset.id,
          asset.title,
          asset.location,
          asset.categoryLabel,
          asset.subcategory,
          asset.description,
          ...asset.tags
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    if (state.sort === 'price-asc') {
      list.sort((a, b) => {
        const pa = getSortPriceBRL(a);
        const pb = getSortPriceBRL(b);
        if (pa === null && pb === null) return 0;
        if (pa === null) return 1;
        if (pb === null) return -1;
        return pa - pb;
      });
    } else if (state.sort === 'price-desc') {
      list.sort((a, b) => {
        const pa = getSortPriceBRL(a);
        const pb = getSortPriceBRL(b);
        if (pa === null && pb === null) return 0;
        if (pa === null) return 1;
        if (pb === null) return -1;
        return pb - pa;
      });
    } else if (state.sort === 'code') {
      list.sort((a, b) => a.id.localeCompare(b.id));
    } else {
      list.sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return list;
  }

  function isInDesk(assetId) {
    return state.desk.some((item) => item.id === assetId);
  }

  function renderCatalog() {
    const items = getFilteredAssets();
    els.resultsCount.textContent =
      items.length === 1 ? '1 oportunidade' : `${items.length} oportunidades`;
    els.activeCurrencyLabel.textContent = state.currency === 'BRL' ? 'BRL (R$)' : 'USD (US$)';

    if (items.length === 0) {
      els.assetsGrid.innerHTML = '';
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;
    els.assetsGrid.innerHTML = items
      .map((asset) => {
        const inDesk = isInDesk(asset.id);
        const topSpecs = asset.specs.slice(0, 2);
        const priceInfo = formatAssetPrice(asset, 1);

        return `
        <article class="asset-card" data-id="${asset.id}">
          <div class="asset-card__media" data-action="open-modal" data-id="${asset.id}">
            <img src="${asset.image}" alt="${asset.title}" loading="lazy" />
            <div class="asset-card__top-badges">
              <span class="badge-code">${asset.id}</span>
              <span class="badge-status">${asset.badge}</span>
            </div>
            <span class="asset-card__yield">${asset.yieldInfo}</span>
          </div>

          <div class="asset-card__body">
            <div class="asset-card__meta">
              <span>${asset.categoryLabel}</span>
              <span>${asset.subcategory}</span>
            </div>
            <div class="asset-card__location">${asset.location}</div>
            <h3 class="asset-card__title" data-action="open-modal" data-id="${asset.id}">
              ${asset.title}
            </h3>

            <div class="asset-card__specs">
              ${topSpecs
                .map(
                  (spec) => `
                  <div class="spec-mini">
                    <span>${spec.label}</span>
                    <strong>${spec.value}</strong>
                  </div>
                `
                )
                .join('')}
            </div>

            <div class="asset-card__footer">
              <div class="asset-card__price-row">
                <span class="asset-card__price">${priceInfo.main}</span>
                <span class="asset-card__unit">${priceInfo.sub}</span>
              </div>

              <div class="asset-card__actions">
                <button type="button" class="btn btn--outline btn--sm" data-action="open-modal" data-id="${asset.id}">
                  Ver Dossiê
                </button>
                <button type="button" class="btn btn--sm ${inDesk ? 'btn--in-desk' : 'btn--primary'}" data-action="toggle-desk" data-id="${asset.id}">
                  ${inDesk ? '&#10003; Na Mesa' : '+ Mesa'}
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
      })
      .join('');
  }

  function addToDesk(assetId, openDrawerAfter = false) {
    const asset = ASSETS.find((a) => a.id === assetId);
    if (!asset) return;

    const existing = state.desk.find((i) => i.id === assetId);
    if (existing) {
      if (asset.isCommodity) {
        existing.qty += 1;
        showToast(`Lote adicional incluído: ${asset.id} (${existing.qty}x)`);
      } else {
        showToast(`${asset.id} já está na sua Mesa de Operações.`);
      }
    } else {
      state.desk.push({
        id: asset.id,
        qty: 1,
        intent: asset.isCommodity ? 'Compra Spot / Contrato' : 'Solicitar Dossiê (NDA)'
      });
      showToast(`${asset.id} adicionado à Mesa de Operações.`);
    }

    saveDesk();
    updateDeskUI();
    renderCatalog();

    if (openDrawerAfter) {
      openDrawer();
    }
  }

  function removeFromDesk(assetId) {
    state.desk = state.desk.filter((i) => i.id !== assetId);
    saveDesk();
    updateDeskUI();
    renderCatalog();
  }

  function updateDeskQty(assetId, delta) {
    const item = state.desk.find((i) => i.id === assetId);
    if (!item) return;
    item.qty = Math.max(1, Math.min(24, item.qty + delta));
    saveDesk();
    updateDeskUI();
  }

  function updateDeskIntent(assetId, value) {
    const item = state.desk.find((i) => i.id === assetId);
    if (!item) return;
    item.intent = value;
    saveDesk();
  }

  function getDeskTotals() {
    let totalBRL = 0;
    let totalEUR = 0;
    let negotiableCount = 0;

    state.desk.forEach((entry) => {
      const asset = ASSETS.find((a) => a.id === entry.id);
      if (!asset) return;
      if (asset.priceMode === 'negotiable') {
        negotiableCount += 1;
      } else if (asset.priceMode === 'eur_from') {
        totalEUR += (asset.priceEUR || 10000000) * entry.qty;
      } else {
        totalBRL += asset.priceBRL * entry.qty;
      }
    });

    return { totalBRL, totalEUR, negotiableCount };
  }

  function formatDeskTotalsDisplay() {
    const { totalBRL, totalEUR, negotiableCount } = getDeskTotals();
    const parts = [];
    const altParts = [];

    if (totalBRL > 0) {
      if (state.currency === 'BRL') {
        parts.push(formatMoney(totalBRL, 'BRL'));
        altParts.push(`≈ ${formatMoney(totalBRL, 'USD')}`);
      } else {
        parts.push(formatMoney(totalBRL, 'USD'));
        altParts.push(`≈ ${formatMoney(totalBRL, 'BRL')}`);
      }
    }

    if (totalEUR > 0) {
      const millions = Math.round(totalEUR / 1000000);
      parts.push(`A partir de € ${millions} Mi`);
      altParts.push(`Mín. ${formatEUR(totalEUR)}`);
    }

    if (parts.length === 0) {
      return {
        main: 'Valor a combinar',
        alt: 'Cotação personalizada com a mesa redeoi.com'
      };
    }

    if (negotiableCount > 0) {
      altParts.push(`+ ${negotiableCount} ${negotiableCount > 1 ? 'itens' : 'item'} a combinar`);
    }

    return {
      main: parts.join(' + '),
      alt: altParts.join(' • ')
    };
  }

  function updateDeskUI() {
    const totalItems = state.desk.reduce((acc, i) => acc + i.qty, 0);
    els.cartCount.textContent = String(totalItems);

    if (state.desk.length === 0) {
      els.deskItemsList.innerHTML = '';
      els.deskEmpty.hidden = false;
      els.deskCheckoutForm.hidden = true;
      els.deskConfirmation.hidden = true;
      return;
    }

    els.deskEmpty.hidden = true;
    els.deskConfirmation.hidden = true;
    els.deskCheckoutForm.hidden = false;

    els.deskItemsList.innerHTML = state.desk
      .map((entry) => {
        const asset = ASSETS.find((a) => a.id === entry.id);
        if (!asset) return '';
        const priceInfo = formatAssetPrice(asset, entry.qty);
        const intentOptions = asset.isCommodity
          ? ['Compra Spot / Contrato', 'Contrato Anual (12m)', 'Solicitar FCO / Amostra']
          : ['Solicitar Dossiê (NDA)', 'Proposta de Compra Direta', 'Parceria / Joint Venture'];

        return `
        <div class="desk-item" data-desk-id="${asset.id}">
          <div class="desk-item__top">
            <img class="desk-item__thumb" src="${asset.image}" alt="${asset.title}" />
            <div class="desk-item__info">
              <div class="desk-item__code">${asset.id} • ${asset.categoryLabel}</div>
              <div class="desk-item__title">${asset.title}</div>
              <div class="desk-item__price">${priceInfo.main}</div>
            </div>
            <button type="button" class="desk-item__remove" data-desk-action="remove" data-id="${asset.id}" aria-label="Remover ativo">&times;</button>
          </div>
          <div class="desk-item__controls">
            <select class="desk-item__intent" data-desk-action="intent" data-id="${asset.id}" aria-label="Tipo de interesse">
              ${intentOptions
                .map(
                  (opt) =>
                    `<option value="${opt}" ${entry.intent === opt ? 'selected' : ''}>${opt}</option>`
                )
                .join('')}
            </select>
            ${
              asset.isCommodity
                ? `
              <div class="qty-control" aria-label="Quantidade de lotes">
                <button type="button" data-desk-action="dec" data-id="${asset.id}">−</button>
                <span>${entry.qty} ${entry.qty > 1 ? 'lotes' : 'lote'}</span>
                <button type="button" data-desk-action="inc" data-id="${asset.id}">+</button>
              </div>
            `
                : `<span style="font-size:0.75rem;color:var(--ink-subtle)">1 unidade</span>`
            }
          </div>
        </div>
      `;
      })
      .join('');

    const totalsDisplay = formatDeskTotalsDisplay();
    els.summaryCount.textContent = `${state.desk.length} ativo(s) • ${totalItems} lote(s)`;
    els.summaryTotalMain.textContent = totalsDisplay.main;
    els.summaryTotalAlt.textContent = totalsDisplay.alt;
  }

  // Modal de Dossiê do Ativo
  function openAssetModal(assetId) {
    const asset = ASSETS.find((a) => a.id === assetId);
    if (!asset) return;
    const inDesk = isInDesk(asset.id);
    const priceInfo = formatAssetPrice(asset, 1);

    els.assetModalBody.innerHTML = `
      <div class="asset-modal__media">
        <img src="${asset.image}" alt="${asset.title}" />
        <div class="asset-card__top-badges">
          <span class="badge-code">${asset.id}</span>
          <span class="badge-status">${asset.badge}</span>
        </div>
      </div>
      <div class="asset-modal__details">
        <span class="kicker">${asset.categoryLabel} • ${asset.subcategory}</span>
        <h2 id="modalAssetTitle">${asset.title}</h2>
        <div class="asset-modal__loc">${asset.location} • <strong>${asset.yieldInfo}</strong></div>
        <p class="asset-modal__desc">${asset.description}</p>

        <div class="asset-modal__specs">
          ${asset.specs
            .map(
              (s) => `
              <div class="modal-spec-box">
                <span>${s.label}</span>
                <strong>${s.value}</strong>
              </div>
            `
            )
            .join('')}
        </div>

        <div class="compliance-box">
          <h4>Checklist Documental &amp; Compliance</h4>
          <ul>
            ${asset.compliance.map((c) => `<li>${c}</li>`).join('')}
          </ul>
        </div>

        <div class="asset-modal__cta">
          <div class="asset-modal__price">
            <strong>${priceInfo.main}</strong>
            <span>${priceInfo.modalSub}</span>
          </div>
          <button type="button" class="btn btn--primary" id="modalAddDeskBtn" data-id="${asset.id}">
            ${inDesk ? 'Abrir na Mesa de Operações' : '+ Adicionar à Mesa de Operações'}
          </button>
        </div>
      </div>
    `;

    els.assetModal.hidden = false;
    els.assetModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const addBtn = document.getElementById('modalAddDeskBtn');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        closeAssetModal();
        addToDesk(asset.id, true);
      });
    }
  }

  function closeAssetModal() {
    els.assetModal.hidden = true;
    els.assetModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Drawer Mesa de Operações
  function openDrawer() {
    updateDeskUI();
    els.deskOverlay.hidden = false;
    els.deskDrawer.classList.add('is-open');
    els.deskDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    els.deskOverlay.hidden = true;
    els.deskDrawer.classList.remove('is-open');
    els.deskDrawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Modal Cadastrar Ativo
  function openSellModal() {
    els.sellAssetForm.hidden = false;
    els.sellConfirmation.hidden = true;
    els.sellModal.hidden = false;
    els.sellModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeSellModal() {
    els.sellModal.hidden = true;
    els.sellModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function buildProtocolSummary(protocolId) {
    const name = document.getElementById('buyerName').value.trim();
    const company = document.getElementById('buyerCompany').value.trim();
    const email = document.getElementById('buyerEmail').value.trim();
    const phone = document.getElementById('buyerPhone').value.trim();
    const profile = document.getElementById('buyerProfile').value;
    const notes = document.getElementById('buyerNotes').value.trim();
    const totalsDisplay = formatDeskTotalsDisplay();

    const lines = [
      `PROTOCOLO DE INTERESSE — ${CONFIG.brandName.toUpperCase()}`,
      `Protocolo: ${protocolId}`,
      `Data: ${new Date().toLocaleString('pt-BR')}`,
      `E-mail da Mesa: ${CONFIG.contactEmail}`,
      `--------------------------------------------------`,
      `INTERESSADO: ${name}${company ? ' (' + company + ')' : ''}`,
      `PERFIL: ${profile}`,
      `E-MAIL: ${email}`,
      `TELEFONE: ${phone}`,
      `--------------------------------------------------`,
      `ATIVOS SELECIONADOS:`
    ];

    state.desk.forEach((entry, idx) => {
      const asset = ASSETS.find((a) => a.id === entry.id);
      if (!asset) return;
      const pInfo = formatAssetPrice(asset, entry.qty);
      lines.push(
        `${idx + 1}. [${asset.id}] ${asset.title}`,
        `   Modalidade: ${entry.intent} | Qtd: ${entry.qty} ${asset.orderUnit}`,
        `   Condição / Valor: ${pInfo.main}`
      );
    });

    lines.push(
      `--------------------------------------------------`,
      `RESUMO DE VOLUME: ${totalsDisplay.main} (${totalsDisplay.alt})`,
      notes ? `OBSERVAÇÕES: ${notes}` : ''
    );

    return lines.filter(Boolean).join('\n');
  }

  function setCategoryFilter(category, scrollToCatalog = false) {
    state.category = category;
    els.filterTabs.forEach((tab) => {
      const active = tab.dataset.category === category;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    renderCatalog();
    if (scrollToCatalog) {
      document.getElementById('vitrine').scrollIntoView({ behavior: 'smooth' });
    }
  }

  // Event Listeners
  function bindEvents() {
    // Moeda
    els.currencyBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.currency = btn.dataset.currency;
        els.currencyBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        renderCatalog();
        updateDeskUI();
        showToast(`Moeda alterada para ${state.currency}`);
      });
    });

    // Tabs de categoria
    els.filterTabs.forEach((tab) => {
      tab.addEventListener('click', () => setCategoryFilter(tab.dataset.category));
    });

    // Tags rápidas
    els.tagChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        state.tag = chip.dataset.tag;
        els.tagChips.forEach((c) => c.classList.toggle('is-active', c === chip));
        renderCatalog();
      });
    });

    // Busca & ordenação
    els.catalogSearch.addEventListener('input', (e) => {
      state.search = e.target.value;
      renderCatalog();
    });

    els.catalogSort.addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderCatalog();
    });

    els.resetFiltersBtn.addEventListener('click', () => {
      state.category = 'all';
      state.tag = 'all';
      state.search = '';
      state.sort = 'featured';
      els.catalogSearch.value = '';
      els.catalogSort.value = 'featured';
      els.tagChips.forEach((c) => c.classList.toggle('is-active', c.dataset.tag === 'all'));
      setCategoryFilter('all');
    });

    // Busca do Hero
    els.heroSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      state.search = els.heroKeyword.value;
      els.catalogSearch.value = state.search;
      setCategoryFilter(els.heroCategory.value, true);
    });

    // Cards das verticais e links do footer
    document.querySelectorAll('[data-jump-category]').forEach((card) => {
      card.addEventListener('click', () => setCategoryFilter(card.dataset.jumpCategory, true));
    });

    document.querySelectorAll('[data-footer-cat]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        setCategoryFilter(link.dataset.footerCat, true);
      });
    });

    // Delegação nos cards da vitrine
    els.assetsGrid.addEventListener('click', (e) => {
      const target = e.target.closest('[data-action]');
      if (!target) return;
      const { action, id } = target.dataset;
      if (action === 'open-modal') {
        openAssetModal(id);
      } else if (action === 'toggle-desk') {
        if (isInDesk(id)) {
          openDrawer();
        } else {
          addToDesk(id, false);
        }
      }
    });

    // Delegação na Mesa de Operações
    els.deskItemsList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-desk-action]');
      if (!btn) return;
      const { deskAction, id } = btn.dataset;
      if (deskAction === 'remove') removeFromDesk(id);
      if (deskAction === 'inc') updateDeskQty(id, 1);
      if (deskAction === 'dec') updateDeskQty(id, -1);
    });

    els.deskItemsList.addEventListener('change', (e) => {
      const select = e.target.closest('[data-desk-action="intent"]');
      if (!select) return;
      updateDeskIntent(select.dataset.id, select.value);
    });

    // Abrir / Fechar Drawer
    els.openDeskDrawer.addEventListener('click', openDrawer);
    els.openDeskFooter.addEventListener('click', (e) => {
      e.preventDefault();
      openDrawer();
    });
    els.closeDeskDrawer.addEventListener('click', closeDrawer);
    els.deskOverlay.addEventListener('click', closeDrawer);
    els.deskBrowseBtn.addEventListener('click', () => {
      closeDrawer();
      document.getElementById('vitrine').scrollIntoView({ behavior: 'smooth' });
    });

    // Submit Checkout LOI
    els.deskCheckoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const protocolId = `ROI-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      state.lastProtocolText = buildProtocolSummary(protocolId);
      els.protocolNumber.textContent = protocolId;
      els.deskCheckoutForm.hidden = true;
      els.deskItemsList.innerHTML = '';
      els.deskConfirmation.hidden = false;
      state.desk = [];
      saveDesk();
      els.cartCount.textContent = '0';
      renderCatalog();
      showToast(`Protocolo ${protocolId} gerado com sucesso!`);
    });

    els.downloadProtocolBtn.addEventListener('click', () => {
      if (!state.lastProtocolText) return;
      const blob = new Blob([state.lastProtocolText], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${els.protocolNumber.textContent}.txt`;
      a.click();
      URL.revokeObjectURL(url);
    });

    els.newDeskBtn.addEventListener('click', () => {
      closeDrawer();
      document.getElementById('vitrine').scrollIntoView({ behavior: 'smooth' });
    });

    // Enviar via WhatsApp
    els.sendWhatsappDesk.addEventListener('click', () => {
      const name = document.getElementById('buyerName').value.trim() || 'Investidor';
      const totalsDisplay = formatDeskTotalsDisplay();
      const itemsText = state.desk
        .map((entry) => {
          const a = ASSETS.find((x) => x.id === entry.id);
          if (!a) return '';
          const pInfo = formatAssetPrice(a, entry.qty);
          return `• ${a.id} — ${a.title} (${entry.qty}x | ${entry.intent} | ${pInfo.main})`;
        })
        .filter(Boolean)
        .join('\n');

      const msg = [
        `Olá equipe *redeoi.com*! Meu nome é ${name}.`,
        `Tenho interesse nos seguintes ativos selecionados na vitrine:`,
        itemsText,
        `Resumo: ${totalsDisplay.main} (${totalsDisplay.alt}).`,
        `Aguardo retorno para NCNDA e próximos passos.`
      ].join('\n\n');

      const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
      window.open(url, '_blank', 'noopener');
    });

    // Modal Dossiê
    els.closeAssetModal.addEventListener('click', closeAssetModal);
    els.assetModal.addEventListener('click', (e) => {
      if (e.target === els.assetModal) closeAssetModal();
    });

    // Modal Vender / Captar Ativo
    [
      'openSellModalHeader',
      'openSellModalMobile',
      'openSellModalHero',
      'openSellModalBanner',
      'openSellModalFooter'
    ].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          els.mobileNav.hidden = true;
          openSellModal();
        });
      }
    });

    els.closeSellModal.addEventListener('click', closeSellModal);
    els.closeSellDone.addEventListener('click', closeSellModal);
    els.sellModal.addEventListener('click', (e) => {
      if (e.target === els.sellModal) closeSellModal();
    });

    els.sellAssetForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const code = `CAP-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      els.sellProtocolCode.textContent = code;
      els.sellAssetForm.reset();
      els.sellAssetForm.hidden = true;
      els.sellConfirmation.hidden = false;
      showToast(`Ativo protocolado sob ${code}`);
    });

    // Menu Mobile
    els.mobileMenuBtn.addEventListener('click', () => {
      const open = els.mobileNav.hidden;
      els.mobileNav.hidden = !open;
      els.mobileMenuBtn.setAttribute('aria-expanded', String(open));
    });

    els.mobileNav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        els.mobileNav.hidden = true;
      });
    });

    // Esc fecha modais e drawer
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAssetModal();
        closeSellModal();
        closeDrawer();
      }
    });
  }

  function init() {
    if (els.currentYear) {
      els.currentYear.textContent = String(new Date().getFullYear());
    }
    renderTicker();
    renderCatalog();
    updateDeskUI();
    bindEvents();
  }

  init();
})();
