ROBERT ROSINA — COMPACT BOOKING WEBSITE
=======================================

Single-page booking website. Your photo, biography, Sydney prices, links to
all 85 song previews, video area, full setlist PDF and contact details.
Original CNAME and static hosting structure are preserved.

AUDIO FILES — DIRECT REPLACEMENT
--------------------------------
Every song has an MP3 filename under assets/audio/. The website already has
an ACTIVE 'Listen' button pointing to that filename (no 'Coming soon').
The 85 provided MP3 files are short SILENT placeholders, not actual samples.

1. Record the songs. Export each recording as a regular MP3.
2. Check 'song-catalogue.csv' to find each exact song MP3 filename.
3. Copy your new MP3 over the matching placeholder inside assets/audio/.
4. Upload the files to the same locations on your host.

YOU DO NOT NEED TO REBUILD THE WEBSITE to activate the MP3 controls. File
URLs are fixed. If your host deploys dist/, place files in dist/assets/audio/
OR replace files under assets/audio/ and run 'npm run build' to regenerate dist/.

Important: These are silent placeholder files. Upload your actual recordings
before sharing the live page as a finished audio demo experience.

VIDEO
-----
When your YouTube performance video is ready, open index.html, find:
  id="videoSlot" data-youtube-id=""
Set data-youtube-id to the 11-character YouTube video ID.
Then run npm run build and republish dist/index.html.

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
