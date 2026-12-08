# redeoi.com — Landing Page & Vitrine E-commerce de Ativos

Site institucional e plataforma de vitrine e-commerce para a **redeoi.com — Aquisições & Negócios Imobiliários**, especializada em intermediação de ativos, compra e venda de imóveis, terras produtivas, commodities e ativos especiais.

Projeto 100% estático (HTML5, CSS3 e JavaScript puro), pronto para hospedagem gratuita e imediata no **GitHub Pages** sem necessidade de build.

---

## Funcionalidades Incluídas

- **Identidade Visual Oficial**: Paleta inspirada na logomarca da `redeoi.com` (verde floresta `#0E4D1B`, ouro latão `#C19A52` e marfim).
- **Barra de Referência de Commodities + Alternância BRL / USD**: Conversão instantânea dos valores de toda a vitrine e da Mesa de Operações.
- **Vitrine E-commerce Interativa**:
  - Filtros por vertical (`Imóveis & Terras`, `Commodities`, `Ativos Especiais`), tags rápidas (`Off-Market`, `Exportação FOB/CIF`, `Renda Passiva`, etc.), busca instantânea e ordenação por valor.
  - **Dossiê do Ativo (Modal)** com especificações técnicas e checklist documental/compliance.
  - **Mesa de Operações (Carrinho Lateral)** com ajuste de lotes para commodities, escolha da intenção (Compra Direta, Contrato Anual, Parceria/JV, Solicitar Dossiê NDA), geração de **Protocolo (LOI)** com download em `.txt` e envio formatado para **WhatsApp**.
- **Formulário de Captação / Mandatos**: Permite que proprietários, produtores e corretores parceiros submetam novos ativos (inclusive em regime Off-Market).

---

## Como Personalizar (Contato e Catálogo)

Abra o arquivo `js/data.js`:

1. **WhatsApp, E-mail e Cotação do Dólar**: edite o objeto `window.REDEOI_CONFIG` no topo do arquivo (troque `whatsappNumber` pelo seu número com DDI + DDD, ex.: `5511988887777`).
2. **Ativos, Imóveis e Commodities**: adicione, edite ou remova itens no array `window.REDEOI_ASSETS`. As imagens ficam na pasta `assets/`.

---

## Como Publicar no GitHub Pages

1. Crie um novo repositório no GitHub (por exemplo, `redeoi-site`).
2. No terminal, dentro desta pasta, envie os arquivos para o repositório:

```bash
git init
git add .
git commit -m "Versão inicial do site redeoi.com"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/redeoi-site.git
git push -u origin main
```

3. No GitHub, acesse **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**, escolha a branch `main` e a pasta `/ (root)` e clique em **Save**.
5. Em poucos minutos o site estará no ar em `https://SEU-USUARIO.github.io/redeoi-site/`.

### Conectar o domínio próprio `redeoi.com`

1. Em **Settings → Pages → Custom domain**, digite `redeoi.com` e clique em **Save**.
2. No painel DNS do seu provedor de domínio, configure os registros `A` apontando para os IPs oficiais do GitHub Pages:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
   E um registro `CNAME` de `www` apontando para `SEU-USUARIO.github.io`.
3. Marque a opção **Enforce HTTPS** assim que o certificado TLS for emitido automaticamente pelo GitHub.
