# Spanish worksheet PDFs

The Spanish site links to the PDFs in `public/worksheets/es/<subject>/`. Each one is
built from the English PDF of the same name: the English text is removed and the
Spanish is drawn in the same place, so pictures, logos and game boards stay the same.

The Spanish text lives in `translations/<subject>/<name>.json`, one entry per block
of text:

```json
{ "id": "p1-4", "en": "Roll the die and move...", "es": "Lanza el dado y avanza..." }
```

- `es` may use `<b>`, `<i>`, `<u>` and `<br>`.
- An `es` equal to `en` leaves that text in English (book titles, word lists).
- An `es` of `" "` removes the English text and draws nothing there. Use it when a
  sentence was split across two entries and the whole Spanish sentence is in the first.

## Setup

```bash
python3 -m venv venv && venv/bin/pip install pymupdf
```

The build uses the Liberation and Carlito fonts (`fonts-liberation2`,
`fonts-crosextra-carlito` on Debian/Ubuntu).

## Fix a translation

1. Edit the `es` text in the JSON file.
2. Rebuild that PDF:

   ```bash
   venv/bin/python build.py "translations/math/Spoons Game.json"
   ```

3. Open the new PDF in `public/worksheets/es/` and check that the text fits.
   The build prints a warning when it had to shrink text below 80% or it overflowed;
   shorten the Spanish if that happens.

## Add a new worksheet

1. Add the English PDF to `public/worksheets/<subject>/` as usual.
2. Extract its text: `venv/bin/python extract.py "../../public/worksheets/math/New Game.pdf"`
3. Fill in the `es` fields in the new JSON file.
4. Build it as above.
5. Add a Spanish title for it in `src/i18n/titles.js`.

`build.py` also rewrites `src/i18n/spanishPdfs.json`, the list the website uses to
decide whether to link to a Spanish PDF or fall back to the English one.

## Kept in English

These are third-party copyrighted lists, so they are not translated and the Spanish site
links to the English originals with a note: Fry Word List, Dolch Word List and the three
Fundations trick word lists. 100's Chart and Number Line to 20 have no words, so they
have no Spanish copy either.
