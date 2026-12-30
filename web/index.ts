/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * SPORTS (the SPORTS drop-up of the footer): each Olympic field of play, summer and winter, and the ones that the
 * Games dropped, in one rack. The user picks the field from the columns of the drop-up.
 *
 * The fields are data (Placements.WBSps.ca, one file for each field of play: sports that share a venue share the
 * file). The picked place of the venue kit draws and mixes them (src/modules/venue/pick.ts; SUB MODULE - ENGINE.PLACE.WBSps.ca/rust/
 * venues of the TAP, /api/sports → wbs-sports-mix).
 *
 * Why: the user asked for it (user, 2026-12-09: "I would like each of these microphone venues created", "a place and
 * a sports placements … that is very very fast to choose from").
 *
 * Used by: src/app.ts (SportsView), src/app/lower-unit-switcher.ts (SPORTS).
 */

import { PickView, catalogue } from '../../../../src/modules/venue/pick';

/** The catalogue of fields. Why: the drop-up lists it, and the view draws the picked one. */
export const SPORTS = catalogue('sports'); // The files of the placements (Placements.WBSps.ca).

/** The SPORTS view: the picked place of the venue kit with this catalogue. */
export class SportsView extends PickView {
  constructor(element: HTMLElement) { super(element, 'sports', SPORTS); }
}
