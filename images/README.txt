Drop your hand scan(s) here, then ping me to re-trace the finger hitboxes.

What to provide, for best speed + quality on every device:
  hand-scan.webp   — primary format, ~1600px on the long edge, quality ~80
  hand-scan.jpg    — same crop/size, as a fallback for older browsers
  (optional) hand-scan@2x.webp — 2x for very large/high-DPI displays (e.g. TV)

Tips for the scan itself:
  - Palm facing the scanner/camera, fingers spread enough that hitboxes
    don't overlap.
  - Crop tight to the hand with a little margin — less background to
    compress and ship.
  - Keep the aspect ratio close to 6:7 (matches the current SVG viewBox,
    600x700) or tell me the real dimensions and I'll adjust the viewBox.

Once it's here, swap the placeholder <g id="placeholder-hand"> block in
index.html for:

  <image href="/images/hand-scan.webp" width="600" height="700"
         preserveAspectRatio="xMidYMid meet" />

and I'll redraw each <path class="finger"> to match the real finger
positions in your scan.
