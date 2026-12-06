# Afthab Tours: Let's Go Uzbek! landing page

Landing page for the KVGCE SEA UAE x Afthab Harish Tours group trip to Uzbekistan (10 to 14 March 2027).

Plain static site. No framework, no build step, no CMS, no cookies, no tracking.
Dark theme by default with a light theme switch in the top bar (the choice is saved in the browser's local storage on that device, not a cookie). Poster yellow accents, Geist and Geist Mono fonts (self-hosted in fonts/, SIL Open Font License, no Google Fonts request), and light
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
- On phones each day ends with an end-of-day card that has a night photo (images/stops/night-*): Tashkent City at night (Drksll, CC BY-SA 4.0), Tashkent City towers (Yorqulov Husan, CC BY 4.0), Gur-e-Amir at night (Bernd Dittrich, Unsplash) and Tashkent International Airport at night (BeshevI, CC BY-SA 4.0) for the night-time departure. The yellow Departure card is text only by design.
- Shah-i-Zinda (Dave Meckler), Chorsu Bazaar spices (Zuyet Awarmatik), plov (Otabek Xatipov) and bread (Dasha Novikova): Unsplash, free to use. Credits are in the page footer.

## Upload to Hostinger (File Manager)

1. hPanel > Websites > Add website (or Domains > Subdomains) and create the site this page will live on, for example `uzbekistan.afthabtours.com`. Keep it separate from any existing site.
2. Open that website's File Manager and go into its `public_html` folder.
3. Upload `index.html`, `.htaccess`, `robots.txt`, `sitemap.xml`, `favicon.ico`, `favicon-32.png` and the `css`, `js`, `fonts` and `images` folders. Keep the folder structure exactly as it is.
4. Enable SSL for the domain (hPanel > Security > SSL) so the page opens on https.
5. Turn on the website's cache (hPanel > Websites > Performance > Cache) so the Hostinger CDN serves the page from its edge.
6. After every later upload, clear the cache (hPanel > Websites > Performance > Cache > Clear cache) so the new page shows at once.
7. Open the URL on your phone and tap the WhatsApp button to test.

All paths are relative, so the page also works from a subfolder (for example `public_html/uzbekistan/`).

## Before sharing: set the final URL

WhatsApp needs full URLs for the link preview. In `index.html`, replace every `https://uzbekistan.afthabtours.com/` with the real address of the page (3 places: `og:url`, `og:image` and `twitter:image`). Then paste the link into a WhatsApp chat with yourself to check the preview.

## Search engines

The page is open to search engines: `<meta name="robots" content="index, follow">`, a canonical link, a `robots.txt`, a `sitemap.xml` and TouristTrip structured data built only from facts shown on the page (dates, places, starting price, organiser). If the page moves to its own domain, replace `https://revived-gold-partridge-11.hostingersite.com/` with the new address in `index.html` (canonical, og:url, og:image, twitter:image and the structured data), `robots.txt` and `sitemap.xml`.

Hostinger serves its own robots.txt on temporary `*.hostingersite.com` addresses and blocks Google there, so Google only indexes the page once it is on a real domain. To keep the page out of search again, set the robots meta tag back to `noindex, nofollow`.

## Updating CSS or JS

Speed (Lighthouse 100 target): fonts are self-hosted (only the main Geist font is preloaded; Geist Mono loads when needed), the first screen is visible from the first paint and only slides up a little (no fade waiting for the script), the header uses a small copy of the KVGCE logo, the 720px phone hero (`images/hero-720.webp`) is saved at a lighter quality (WebP 36) to keep the phone score at 100, the hero has 720/900/1200/1600px versions with a matching preload, and everything below the first screen waits until it is near: the photo ring starts (and fetches its photos) only as it comes close, gallery photos sit in fixed 4:5 frames with `content-visibility: auto`, the itinerary is laid out and set up only when it is about 1200px away, and the lower text sections use `content-visibility: auto` with their usual heights reserved in `css/style.css`. If a lower section's content changes a lot, update its `contain-intrinsic-size` height there. The Geist font files are trimmed to the 400 to 600 weights and only the characters the page uses (their `unicode-range` in `css/style.css` lists them). If new text adds a character outside that list (for example another accented letter), it shows in the fallback font until the fonts are rebuilt with it. `.htaccess` lets browsers keep the versioned CSS, JS, images and fonts for a year.

`.htaccess` tells browsers to cache CSS, JS, images and fonts for a year. After any change to `css/style.css`, `js/main.js` or an image, bump the `?v=` number in `index.html` (the CSS, JS and every `images/` link carry it) so phones load the new files.

## Itinerary bus

- **Scroll tour (default, phones and desktops):** the itinerary pins and the days slide sideways as you scroll, with a bus driving along a road with one stop per day. Each day card is followed by one big card per place to visit, with a photo where an accurately labelled one exists and a numbered card otherwise. On phones the day card is stacked, and an end-of-day card after the places carries the hotel and optional activities. The tour only switches on if every card fits the screen height (a day card may drop its photo strip to fit). Otherwise, and for visitors who prefer reduced motion, the normal vertical timeline shows, with a small bus riding down the yellow line.
- **Quick view:** a switch above the itinerary, and a button inside the tour, show all five days at a glance (date, title, numbered places, entrance-included marks, travel and hotel). The choice is remembered in the browser's local storage on that device only.
- **Photo sources:** Unsplash, plus Wikimedia Commons photos (CC BY-SA 4.0, CC BY 4.0, CC BY-SA 3.0 and CC0, each credited in the footer with a link to its file page). Every place card now has a photo labelled on Commons as that exact place. Card photos are exported at 960 to 1080px wide and day banners at 1600px so they stay sharp on high-density screens.
