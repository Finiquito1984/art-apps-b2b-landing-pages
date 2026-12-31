# Submeter o sitemap no Google Search Console

Feito a 31/12/2026: sitemap submetido no Google e no Bing com o domínio art-apps.com. Os passos ficam para referência.

1. Confirmar que https://art-apps.com/sitemap.xml abre e lista os URL canónicos.
2. Abrir https://search.google.com/search-console com a conta Google que gere o site. Usar uma propriedade do tipo **Prefixo do URL**: https://art-apps.com/.
3. Se a propriedade ainda não estiver verificada, escolher **Etiqueta HTML**. A página principal já tem uma etiqueta google-site-verification: antes de criar outra, confirmar que conta já tem acesso. Manter a etiqueta existente; se for preciso uma nova, acrescentá-la ao head da página principal.
4. Em **Sitemaps**, submeter https://art-apps.com/sitemap.xml e confirmar que o estado fica como **Processado com êxito**.
5. Usar **Inspeção de URL → Testar URL publicado → Solicitar indexação**, primeiro para https://art-apps.com/invoiceszip/, depois para a página principal e para o guia https://art-apps.com/guides/download-all-amazon-invoices/. Não repetir os pedidos várias vezes, porque existe uma quota.
6. Opcional: no Bing Webmaster Tools, importar o site a partir do Search Console e submeter o mesmo sitemap.
7. Ao fim de uma ou duas semanas, consultar **Desempenho** e **Indexação de páginas**. Quando houver alterações, atualizar o lastmod apenas das páginas alteradas.
