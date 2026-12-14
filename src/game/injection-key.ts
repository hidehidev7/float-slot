import type {InjectionKey} from "vue";
import type {Game} from "#game/game";

export const gameKey = Symbol("game") as InjectionKey<Game>;
