ROBERT ROSINA — COMPACT BOOKING WEBSITE
======================================

Full-bleed photographic hero with overlaid navigation and introduction. Editorial teal, ivory and gold booking website with established photo, biography, performance
video, Sydney prices, five performance programmes, 85-song repertoire,
11 recorded song previews, current downloadable brochure and contact details.
Original CNAME and static hosting structure are preserved.
Locally hosted Cormorant and DM Sans fonts include their OFL licences in
assets/fonts/. The performance video loads when its play control is selected;
the direct YouTube link remains available.

PROGRAMMES
----------
Mixed Repertoire       3 sets / 36 songs (first two are the core programme)
Party & Dance          2 sets / 24 songs
Pub & Singalong        2 sets / 24 songs
Relaxed Acoustic       2 sets / 24 songs
Romantic & Intimate    2 sets / 24 songs

The cards open the corresponding sample setlist pages in the brochure.
The brochure running orders match the eleven performance sets in the current MobileSheets file. The private requests/reserve list and ratings are not published.

AUDIO FILES — RECORDED SAMPLES AND PLACEHOLDERS
----------------------------------------------
The complete 85-song repertoire remains visible. Only songs with actual
recordings have a Listen button. Retained audio assets, including inactive
placeholders, remain available for future replacement. The catalogue can
be searched by song or artist and filtered to show recorded samples only.

To add a recording:
1. Find the song in song-catalogue.csv. Replace its placeholder MP3 with
   your recording or create an appropriate new MP3 in assets/audio/.
2. In index.html, find its song row and change data-has-audio="false" to
   data-has-audio="true". Copy a Listen button from an existing recorded
   song into the row before its closing </li>. Update its aria-label,
   data-artist, data-audio and data-title to match the recording.
3. Update the CSV sample_mp3 path and status to available. Update the
   Audio samples count on the page to reflect the additional recording.
4. Run npm run build to regenerate dist/ and deploy the updated site.
   If hosting the repository root directly, publish the root index.html
   and assets/ changes as well.

PDF
---
The brochure and programme cards point to:
assets/documents/Robert_Rosina_Repertoire_and_Sample_Setlists.pdf
The PDF includes current Sydney pricing, the 85-song repertoire and five
performance programmes with eleven suggested running orders.

PRICING
-------
1 x 30 minutes $250
1 x 50 minutes $300
2 x 50 minutes $450
3 x 45 minutes $600
Breaks are included between sets. Weddings, duo and travel quoted separately.

CONTACT
-------
0405 113 144 | robertrosina@outlook.com.au
