# Afthab Tours: Let's Go Uzbek! landing page

Landing page for the KVGCE SEA UAE x Afthab Harish Tours group trip to Uzbekistan (10 to 14 March 2027).

Plain static site. No framework, no build step, no CMS, no cookies, no tracking.
Dark theme by default with a light theme switch in the top bar (the choice is saved in the browser's local storage on that device, not a cookie). Poster yellow accents, Geist and Geist Mono fonts (Google Fonts), and light
scroll animations in vanilla JS (about 6 KB). Motion turns off for visitors who prefer reduced motion.

```
index.html          the page (all content lives here)
css/style.css       all styles
js/main.js          animations and the theme switch: text reveals, headline letter drop and ribbon, 3D photo ring, photo tilt, timeline, counters
images/             Registan location photo, day photos, place/food photos (WebP + JPG), logos, link preview
favicon.ico         favicon (Afthab mark)
favicon-32.png
```

## Photos

- The hero is plain text in the site font (Geist) with a sunset photo of the Gur-e-Amir Mausoleum in Samarkand below it (Nicky Onthemove, Unsplash) (images/hero-*), nothing written over the photo. The poster crop is used only for the WhatsApp link preview.
- The swipe gallery (images/gallery/) has 21 mixed photos, including three hotel-room shots, a breakfast spread, the Tashkent skyline and Bibi-Khanym in Samarkand (the room photos are mood only and the page says they are not the actual hotel), plus: an Uzbek dancer, people in silk and ikat at the Registan, Chimgan and Amirsoy mountains, mountain lakes, spring blossom, plov, a fruit bazaar, a glass of red wine, and Registan and Gur-e-Amir at golden hour and at night. Unsplash photos, shown for inspiration, credits in the footer. The wine photo is mood only, not something the package includes. The Stay and flights cards (images/stay/) show Tashkent and Samarkand at night and two views from an aircraft window; they are city and mood photos, not the hotel or the aircraft, and the page says so.
- Registan Square, Amir Timur Square, Charvak Reservoir and the food spread: from the Afthab Harish Tours itinerary PDF.
- Shah-i-Zinda (Dave Meckler), Chorsu Bazaar spices (Zuyet Awarmatik), plov (Otabek Xatipov) and bread (Dasha Novikova): Unsplash, free to use. Credits are in the page footer.

## Upload to Hostinger (File Manager)

1. hPanel > Websites > Add website (or Domains > Subdomains) and create the site this page will live on, for example `uzbekistan.afthabtours.com`. Keep it separate from any existing site.
2. Open that website's File Manager and go into its `public_html` folder.
3. Upload `index.html`, `favicon.ico`, `favicon-32.png` and the `css`, `js` and `images` folders. Keep the folder structure exactly as it is.
4. Enable SSL for the domain (hPanel > Security > SSL) so the page opens on https.
5. Open the URL on your phone and tap the WhatsApp button to test.

All paths are relative, so the page also works from a subfolder (for example `public_html/uzbekistan/`).

## Before sharing: set the final URL

WhatsApp needs full URLs for the link preview. In `index.html`, replace every `https://uzbekistan.afthabtours.com/` with the real address of the page (3 places: `og:url`, `og:image` and `twitter:image`). Then paste the link into a WhatsApp chat with yourself to check the preview.

## Search engines

The page has `<meta name="robots" content="noindex, nofollow">` so it stays out of Google. It is for the alumni group only.

## Updating CSS or JS

Hostinger tells browsers to cache files for 7 days. After any change to `css/style.css` or `js/main.js`, bump the `?v=` number on both links in `index.html` so phones load the new files.

## Itinerary bus

- **Laptops and desktops** (at least 1100px wide) pin the itinerary and slide the days sideways as you scroll, with a bus driving along a road with one stop per day. Each day card is followed by one big card per place to visit, with a photo where an accurately labelled one exists and a numbered card otherwise. This only switches on if every day card fits the screen height. Otherwise, and for visitors who prefer reduced motion, the normal vertical timeline shows.
- **Phones** keep the vertical timeline, with a small bus riding down the yellow line.
