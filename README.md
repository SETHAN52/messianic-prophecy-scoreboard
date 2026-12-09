# Messianic Prophecy Scoreboard

**Live site:** https://sethan52.github.io/messianic-prophecy-scoreboard/

A retro scoreboard-style ledger of Old Testament prophecies about the Messiah and their fulfillment in Jesus Christ.

- **300+** Old Testament prophecies about the Messiah
- **300+** fulfilled in Jesus Christ at His first coming
- **Prophecy yet to be fulfilled:** “Behold, I am coming soon.” — Jesus (Revelation 22:12, ESV)

Below the scoreboard is a filterable, searchable ledger of 47 well-known fulfilled prophecies. Each card shows the Old Testament prophecy (with an ESV quotation), the New Testament fulfillment reference, and a short summary. Categories: Birth & Lineage, Ministry, Betrayal & Rejection, Death, Resurrection & After.

## Headline figures and sources

| Figure | Meaning | Source |
| --- | --- | --- |
| 300+ | Conservative count of prophecies Jesus fulfilled | GotQuestions.org, “How many prophecies did Jesus fulfill?” |
| 353 | Itemized list “353 Prophecies Fulfilled in Christ Jesus” | accordingtothescriptures.org |
| 456 | OT verses referring to the Messiah or His times | Alfred Edersheim, as cited by GotQuestions.org |
| 574 | OT verses that point to or describe the Messiah | J. Barton Payne, as cited by GotQuestions.org |
| 1 in 10^17 | Odds any one man would fulfill 8 specific messianic prophecies | Peter W. Stoner, *Science Speaks* |

Counts vary depending on whether repeated prophecies, allusions and “types” are included. See the Sources & Notes section on the page.

## Tech

Plain HTML, CSS and JavaScript. No build step.

```
index.html          page
styles.css          styles
js/app.js           ledger rendering, category filters, search
data/prophecies.js  the prophecy ledger data
assets/             emblem, favicon, OG share image
```

To preview locally: `python3 -m http.server` in this folder, then open http://localhost:8000.

## Credits

Scripture quotations: ESV® Bible (The Holy Bible, English Standard Version®), © 2001 by Crossway, a publishing ministry of Good News Publishers. Used by permission. All rights reserved.
Fonts: VT323, Cinzel, Playfair Display (Google Fonts, SIL Open Font License).
Visual style inspired by the Doomsday Scoreboard (March1Studios); all code and artwork here are original.
