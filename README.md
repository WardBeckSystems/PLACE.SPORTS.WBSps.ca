# PLACE.SPORTS.WBSps.ca

The **SPORTS** rack of the Ward-Beck XTM: every Olympic field of play — summer, winter, and the sports the Games
dropped — in one rack. Pick the field from the footer's SPORTS drop-up, which lists the fields in columns:
INDOOR · FIELDS · WATER · STREET · MOUNTAIN · HISTORIC. One click picks the field and opens the rack.

| | |
|---|---|
| Where a position stands | Panned round the listener, like the [ARENA](https://github.com/WardBeckSystems/PLACE.ARENA.WBSps.ca). The farther away a position stands, the **later** it is heard (each field's real size, at 343 m/s, up to 1 s). Outdoors, it is also quieter by distance; indoors, more of the room or hall. |
| How tall it stands | How loud: flat = OFF … +10 dB. |
| Home | Sixteen marks per field, each with a name (players, officials, effects mics, crowd). Each field keeps its marks where they were moved; the sources and levels stay the same from field to field. |

`sports.json` holds the data: one entry per field of play (sports that share a venue share a field: luge and
skeleton ride the BOBSLEIGH, softball plays on BASEBALL, canoe sprint on ROWING). Each entry gives the field's size
and sound, its floor as shapes in metres, and its marks. The venue kit's `src/modules/venue/pick.ts` draws each
field from that data; `tools/check-places.mjs` checks it. `web/index.ts` is the rack.
The Audio Tap mixes it ([PLACE.STAGE.WBSps.ca](https://github.com/WardBeckSystems/PLACE.STAGE.WBSps.ca) `rust/venues`,
`/api/sports`, the field sent on pick) to `wbs-sports-mix`, with its own AES67 transmitter. TENNIS, PING PONG,
HOCKEY, BOXING, SWIMMING and BOBSLEIGH keep racks of their own and appear in the same columns.

Copyright (c) 2026 Ward-Beck Systems (Ward-Beck.com - Ward-Beck.ca). All rights reserved.
