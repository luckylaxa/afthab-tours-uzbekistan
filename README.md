# Afthab Tours: Let's Go Uzbek! landing page

Landing page for the KVGCE SEA UAE x Afthab Harish Tours group trip to Uzbekistan (10 to 14 March 2027).

Plain static site. No framework, no build step, no cookies, no tracking.

```
index.html          the page
css/style.css       all styles
images/             hero (WebP + JPG), logos, link preview image, apple touch icon
favicon.ico         favicon (Afthab mark)
favicon-32.png
```

## Upload to Hostinger (File Manager)

1. hPanel > Websites > Add website (or Domains > Subdomains) and create the site this page will live on, for example `uzbekistan.afthabtours.com`. Keep it separate from any existing site.
2. Open that website's File Manager and go into its `public_html` folder.
3. Upload `index.html`, `favicon.ico`, `favicon-32.png` and the `css` and `images` folders. Keep the folder structure exactly as it is.
4. Enable SSL for the domain (hPanel > Security > SSL) so the page opens on https.
5. Open the URL on your phone and tap the WhatsApp button to test.

All paths are relative, so the page also works from a subfolder (for example `public_html/uzbekistan/`).

## Before sharing: set the final URL

WhatsApp needs full URLs for the link preview. In `index.html`, replace every `https://uzbekistan.afthabtours.com/` with the real address of the page (3 places: `og:url`, `og:image` and `twitter:image`). Then paste the link into a WhatsApp chat with yourself to check the preview.

## Search engines

The page has `<meta name="robots" content="noindex, nofollow">` so it stays out of Google. It is for the alumni group only.
