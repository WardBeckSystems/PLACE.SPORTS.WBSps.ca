# PLACE.SPORTS.WBSps.ca

The **SPORTS** bucket of the Ward-Beck XTM: every Olympic field of play — summer, winter, and the sports the Games
dropped — in one bucket. Pick the field from the footer's SPORTS drop-up, which lists the fields in columns:
INDOOR · FIELDS · WATER · STREET · MOUNTAIN · HISTORIC. One click picks the field and opens the bucket.

| | |
|---|---|
| Where a position stands | Panned round the listener, like the [ARENA](https://github.com/WardBeckSystems/PLACE.ARENA.WBSps.ca). The farther away a position stands, the **later** it is heard (each field's real size, at 343 m/s, up to 1 s). Outdoors, it is also quieter by distance; indoors, more of the room or hall. |
| How tall it stands | How loud: flat = OFF … +10 dB. |
| Home | Sixteen marks per field, each with a name (players, officials, effects mics, crowd). Each field keeps its marks where they were moved; the sources and levels stay the same from field to field. |

The data is in [Placements.WBSps.ca](https://github.com/WardBeckSystems/Placements.WBSps.ca): one JSON file per placement, its patch list (channel, name, mic type, pattern, position) first. `src/modules/venue/pick.ts` in the XTM draws them and `tools/check-places.mjs` checks them.

## Files

| File | Job |
|---|---|
| `web/index.ts` | The catalogue (`SPORTS`, the files of Placements.WBSps.ca) and the view (`SportsView`) of the picked place |
| `test/module-test.json` | The view, the models and the API keys that `tools/module-test.mjs` of the XTM checks |

Test procedure and link check: [TEST.md](TEST.md).

## Licence

Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
