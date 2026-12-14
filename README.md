# Lightframe Astro Planner

**Frame, plan and catch tonight's sky.**

**[Open it at lightframeastro.app](https://lightframeastro.app/)** (formerly fovplanner.com, which still redirects) · free · works in any browser · installs as an app on phones and desktops

Lightframe (formerly *FOV Planner*) is an astrophotography planner built around your own gear. Overlay **every telescope + camera you own on the same target at once**, see which targets actually suit your equipment tonight, under your sky and your horizon, and get a clear answer on whether the night is worth setting up for.

---

## What it does

### Frame
- Search any object by name or catalogue number (M31, NGC 7000, Sh2-240, LBN 777, LDN 1622, "Pelican Nebula") or by coordinates
- One coloured frame per rig, each with its own rotation, reducer/Barlow and mosaic (columns × rows, overlap)
- Field of view, image scale and sampling for your seeing; how much of the frame the target fills, or which mosaic it needs
- **Rig comparison** for the loaded target: detail, relative exposure time, pixels across the target, with the trade-offs in plain words
- **✎ Annotate**: labels everything inside your widest frame on the sky map: deep-sky objects (with outlines), named bright stars, comets at tonight's position, and stars with exoplanets
- **What's in the frame?**: a list of catalogued objects in the field (built-in catalogue plus SIMBAD), when the field is up tonight, and its best months
- **⟷ Measure** angles between any two points; **off-axis guider** footprint with Gaia guide-star check
- **Share** a framing as a link; export coordinates and mosaic panels for ASIAIR, N.I.N.A., Ekos or SharpCap

### Tonight
- A plain **GO / MAYBE / NO-GO** verdict for the night, with the best window per rig
- ~2,200 targets ranked for your rigs: too-small targets are hidden, large ones show the mosaic they need. Filter by galaxies, galaxy groups, nebulae, dark nebulae, remnants, planetaries and clusters
- Filter-aware (narrowband, dual-band and broadband) and Moon-aware; targets you have already imaged are marked ✓ and ranked lower
- **Wish list** with notes and the best month for each target
- Comets brighter than about mag 12, meteor showers, New/Full Moons, and ISS/Tiangong passes that cross your frame
- **✦ Plan my night (AI, test phase)**: a timed session plan for all your rigs, built from the planner's own numbers

### Exo
- Transiting exoplanets you can record from your site: predicted transits, depth, duration, altitude and Moon for the coming nights (NASA Exoplanet Archive)
- **✦ Bonus**: when a target you load has a known exoplanet in the frame (M27 has HD 189733 b just 15′ away), the target card, Tonight's list and the map tell you, with the next transit you can catch

### Sky
- Hourly night forecast: cloud layers from several weather models, rain and storm risk, transparency (dust/haze), dew, and gusts checked against each telescope's wind limit
- **Seeing estimate** in arcseconds from a layered turbulence model
- 7-night outlook, Moon calendar, Bortle class from the Light Pollution Atlas, satellite cloud view, latest airport observation
- **Your horizon**: trees and buildings per site, so every "hours up" figure means hours you can actually shoot
- **At your site now**: live readings from your own sensors (e.g. a CheapoDC dew controller or anemometer), and nearby stations other observers share

### Gallery
- Your processed images online, plate-solved and shown on the sky map wherever that part of the sky is in view
- Private images that stay in your browser; reference images by other photographers with credit and licence

### Gear
- Telescopes, cameras, filters and rigs; filter size and vignetting check
- **Optics check** from one raw FITS sub: sensor tilt, back-focus spacing and guiding, with a history per rig
- **Sync** your setup across devices with a name and 6-digit PIN (encrypted in your browser before it is uploaded), plus backup files

---

## Privacy

- Your equipment, rigs, places and settings are stored **in your own browser**. Nothing is uploaded unless you turn on sync, which is end-to-end encrypted: the server stores data it cannot read
- Shared site stations publish readings only, with the location rounded to about 1 km
- Anonymous visit counts via GoatCounter: no cookies, no personal data

## How it's built

- One file, `index.html`, with no build step; the sky map is [Aladin Lite v3](https://aladin.cds.unistra.fr/AladinLite/)
- Hosted on **Cloudflare Workers**: `worker.js` serves the site and adds the gallery, plate solving, sync, site sensors, AI planner, exoplanet list and a sky-tile cache (images and data in Cloudflare R2)
- `sw.js` + `manifest.webmanifest` make it an installable app that opens instantly and keeps working with a weak signal at the site
- Setup notes: `SETUP-GALLERY.md` (gallery, plate solving), `AI-PLANNER-SETUP.md` (AI planner), `cheapodc-sitefeed/` (site sensor firmware)

## Credits

- Objects: [OpenNGC](https://github.com/mattiaverga/OpenNGC) (CC BY-SA 4.0), the Sharpless catalogue, Lynds LDN/LBN and Green's SNR catalogue via [VizieR](https://vizier.cds.unistra.fr/); object details from [SIMBAD](https://simbad.cds.unistra.fr/) (CDS)
- Sky surveys: DSS2, 2MASS, Pan-STARRS, IPHAS Hα, Mellinger; Northern Sky Narrowband Survey by Stefan Ziegenbalg ([CC BY-NC-SA 4.0](http://www.simg.de/nebulae3/dr0_2/)); Gaia DR3
- Exoplanets: [NASA Exoplanet Archive](https://exoplanetarchive.ipac.caltech.edu/); comets: [Minor Planet Center](https://www.minorplanetcenter.net/); satellites: CelesTrak
- Weather: [Open-Meteo](https://open-meteo.com/); airport observations: [Iowa Environmental Mesonet](https://mesonet.agron.iastate.edu/); [7Timer!](https://www.7timer.info/)
- Light pollution: [Light Pollution Atlas](https://djlorenz.github.io/astronomy/lp/) by David Lorenz
- Plate solving: [astrometry.net](https://nova.astrometry.net/)

## Notes

- Rotation is the position angle of the sensor's short axis, east of north.
- Catalogue sizes for some large faint nebulae are approximate; you can type your own size for any target.
- After an update, reopen the page (or press Ctrl+F5) if you still see the old version.
