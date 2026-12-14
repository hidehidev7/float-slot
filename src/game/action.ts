import type {Game} from "#game/game";
import {FloatManager} from "./float";

export function generate(game: Game): void {
  FloatManager.generate(game);
}
