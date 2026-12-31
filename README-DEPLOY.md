# ART Apps B2B — landing pages (deploy em 2 minutos, 0 €)

Site 100% estático: sem build, sem servidores, sem CDNs. Contador de visitas: GoatCounter, sem cookies (`assets/stats.js` + `assets/count.js`, carregados por `assets/top.js`).

## GitHub Pages
1. Criar repositório público `art-apps-b2b-landing-pages` em github.com/Finiquito1984.
2. Enviar o conteúdo desta pasta (exceto `previews/`, opcional) para a raiz do ramo `main`.
3. Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)` → Save.
4. URL: https://art-apps.com/ (ficheiro CNAME; não apagar)

## Cloudflare Pages
1. dash.cloudflare.com → Workers & Pages → Create → Pages → *Upload assets*.
2. Arrastar esta pasta → Deploy (sem framework, sem build command).
3. Noutro domínio: procurar/substituir `https://art-apps.com/` pelo novo URL em todos os .html, sitemap.xml e robots.txt.

## Depois de publicar as extensões
Editar só `assets/store-links.js` (ID Edge e slug AMO de cada app).

## Google
Search Console → adicionar propriedade → submeter `sitemap.xml`.
