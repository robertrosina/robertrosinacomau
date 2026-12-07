ROBERT ROSINA — COMPACT BOOKING WEBSITE
=======================================

Single-page booking website. Your photo, biography, Sydney prices, links to
10 recorded song previews, full setlist PDF and contact details.
Original CNAME and static hosting structure are preserved.

AUDIO FILES — RECORDED SAMPLES AND PLACEHOLDERS
------------------------------------------------
The complete 85-song repertoire remains visible. Only the 10 songs with
actual recordings have a Listen button. The remaining 75 silent MP3 files
are retained as placeholders under assets/audio/ for future replacement.

To add a recording:
1. Find the exact MP3 filename in song-catalogue.csv and replace the
   corresponding file in assets/audio/ with your recording.
2. In index.html, find the matching song row and change its
   data-has-audio="false" to data-has-audio="true". Copy a Listen button
   from an existing recorded song into the row, before its closing </li>.
   Update its aria-label, data-artist, data-audio and data-title to match
   the new recording. Update the CSV status to available.
3. Run npm run build to regenerate dist/ and deploy the updated site.
   If hosting the repository root directly, publish the root index.html
   and assets/ changes as well.

The placeholder filenames are intentionally preserved; inactive songs have
no public playback button or MP3 URL in the page HTML.

PDF
---
The link 'Full repertoire & sample setlists' points to
assets/documents/Robert_Rosina_Repertoire_and_Sample_Setlists.pdf
The PDF includes current Sydney pricing on page 1, followed by event sample
running orders and your complete repertoire from the earlier brochure.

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
