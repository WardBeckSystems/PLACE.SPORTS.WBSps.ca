/*! Copyright (c) 2016 Tony Kuzub. All rights reserved. Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). Distribution and reuse, in part or in any form, is strictly frowned upon; usage and permissions: 1@like.audio */
/**
 * SPORTS (the footer's SPORTS drop-up; user, 2026-12-09: "I would like each of these microphone venues created", "a
 * place and a sports placements … that is very very fast to choose from"): every Olympic field of play, summer and
 * winter, and the ones the Games dropped, one rack; the field picked from the drop-up's columns. The fields are data
 * (../sports.json, one a field of play: sports that share a venue share it), drawn and mixed by the venue kit's picked
 * place (src/modules/venue/pick.ts; the TAP's PLACE.STAGE.WBSps.ca/rust/venues, /api/sports → wbs-sports-mix).
 */

import { PickView, type Catalogue } from '../../src/modules/venue/pick';
import data from '../sports.json';

export const SPORTS = data as unknown as Catalogue;

export class SportsView extends PickView {
  constructor(el: HTMLElement) { super(el, 'sports', SPORTS); }
}
