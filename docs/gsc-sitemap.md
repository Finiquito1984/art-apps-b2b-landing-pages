# Submeter o sitemap no Google Search Console

Preparação concluída. O sitemap ainda não foi submetido automaticamente. A submissão requer a conta Google do Artur que gere o site; avisar antes de usar essa conta.

1. Confirmar que https://finiquito1984.github.io/art-apps-b2b-landing-pages/sitemap.xml abre e lista os URL canónicos.
2. Abrir https://search.google.com/search-console com a conta Google que gere o site. Usar uma propriedade do tipo **Prefixo do URL**: https://finiquito1984.github.io/art-apps-b2b-landing-pages/. O domínio github.io não permite verificar uma propriedade de domínio por DNS.
3. Se a propriedade ainda não estiver verificada, escolher **Etiqueta HTML**. A página principal já tem uma etiqueta google-site-verification: antes de criar outra, confirmar que conta já tem acesso. Manter a etiqueta existente; se for preciso uma nova, acrescentá-la ao head da página principal.
4. Em **Sitemaps**, submeter https://finiquito1984.github.io/art-apps-b2b-landing-pages/sitemap.xml e confirmar que o estado fica como **Processado com êxito**.
5. Usar **Inspeção de URL → Testar URL publicado → Solicitar indexação**, primeiro para https://finiquito1984.github.io/art-apps-b2b-landing-pages/invoiceszip/, depois para a página principal e para o guia https://finiquito1984.github.io/art-apps-b2b-landing-pages/guides/download-all-amazon-invoices/. Não repetir os pedidos várias vezes, porque existe uma quota.
6. Opcional: no Bing Webmaster Tools, importar o site a partir do Search Console e submeter o mesmo sitemap.
7. Ao fim de uma ou duas semanas, consultar **Desempenho** e **Indexação de páginas**. Quando houver alterações, atualizar o lastmod apenas das páginas alteradas.

Nota: https://finiquito1984.github.io/art-apps-b2b-landing-pages/robots.txt referencia o sitemap, mas os motores de pesquisa só leem o robots.txt na raiz do domínio (https://finiquito1984.github.io/robots.txt). Por isso, o sitemap deve ser submetido manualmente.
