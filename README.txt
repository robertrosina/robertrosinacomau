ROBERT ROSINA — ACOUSTIC MUSIC BOOKING WEBSITE
===============================================

The site contains a single client-facing booking page, in a warm parchment/ivory
colour palette, featuring your photograph, biography, video space, rates,
contact details and all 85 songs divided into Upbeat Songs and Ballads.

MP3 PLACEHOLDERS FOR ALL 85 SONGS
---------------------------------
Every song has a dedicated filename under assets/audio/.
The 85 supplied MP3 files are deliberately silent 0.6-second PLACEHOLDERS.
They are NOT recordings of any song. Consequently, the public page displays
"Coming soon" and disables playback until you add a real sample.
No older MP3 samples have been carried over.

To add a song recording:
1. Open song-catalogue.csv to find its exact sample_mp3 path.
2. Replace that MP3 file with your genuine recording (keep the filename).
3. From the site directory, run: npm run build
4. Publish the updated dist/ directory as usual.

The build recognises a real MP3 as a file >10 KB and automatically activates
its Listen button and counts it in the Listen now filter.
Use MP3 clips of at least 10 KB; normal 20–45-second audio previews easily qualify.
If uploading directly to your web host instead of building locally, update
and publish the generated dist/index.html too.

ADD A PERFORMANCE VIDEO
-----------------------
Edit index.html: find id="videoSlot" data-youtube-id="".
Set data-youtube-id to the 11-character YouTube video ID, then rebuild.

PRICING / SITE CONTENT
----------------------
Sydney bookings: 1x30min $250, 1x50min $300, 2x50min $450, 3x45min $600.
Duo, wedding and outside Sydney bookings: quoted separately.
The original HTML and assets are kept editable. There is no external
JavaScript framework. The optional heading/body web fonts have sensible
built-in fallbacks and are not bundled with this archive.

PUBLISHING
----------
For GitHub Pages or similar static hosting, publish dist/ (or build the
site as part of deployment). CNAME and original redirect pages are retained.

CONTACT
-------
0405 113 144  |  robertrosina@outlook.com.au
