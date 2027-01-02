# NusaraCommerce shop

A one-page product catalogue for NusaraCommerce printables. Every card links to the product's own page on Etsy and on Gumroad.

- `index.html`: the page (13 products in 4 groups, as on the Etsy shop sections)
- `style.css`: the styles
- `favicon.svg`: the browser tab icon

Product pictures load from the Gumroad product covers. No tracking scripts, no forms.

To update: edit the product cards in `index.html` (name, short description, prices and links).

## SEO

- `robots.txt` and `sitemap.xml` tell search engines what to crawl. Change `<lastmod>` in `sitemap.xml` when the page changes a lot.
- Product structured data (schema.org JSON-LD) is built in the browser from the product cards by the small script at the end of `index.html`. Keep each card's shape (`article.card` with `h3`, `img`, `p`, and `a.btn.etsy` / `a.btn.gumroad` buttons ending in `$price`) and the data stays correct with no extra edits.
- Google Search Console: add the URL-prefix property `https://nusaracommerce-commit.github.io/`, verify with the HTML tag method (paste the `<meta name="google-site-verification" ...>` tag into `<head>`), then submit `sitemap.xml`.
