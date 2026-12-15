import type {Game} from "#game/game";
import {FloatManager, FloatObject} from "./float";

export function startGeneration(game: Game): void {
  FloatManager.generate(game);
}

export function putNewFloat(floatObject: FloatObject, game: Game) {
  game.float.floatObject = floatObject;
}
