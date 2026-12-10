/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (1@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * SPORTS (the footer's SPORTS drop-up; user, 2026-12-09: "I would like each of these microphone venues created", "a
 * place and a sports placements … that is very very fast to choose from"): every Olympic field of play, summer and
 * winter, and the ones the Games dropped, one rack; the field picked from the drop-up's columns. The fields are data
 * (Placements.WBSps.ca, a file each, one a field of play: sports that share a venue share it), drawn and mixed by the venue kit's picked
 * place (src/modules/venue/pick.ts; the TAP's PLACE.STAGE.WBSps.ca/rust/venues, /api/sports → wbs-sports-mix).
 */

import { PickView, catalogue } from '../../src/modules/venue/pick';

export const SPORTS = catalogue('sports'); // the placements' own files (Placements.WBSps.ca)

export class SportsView extends PickView {
  constructor(el: HTMLElement) { super(el, 'sports', SPORTS); }
}
