import {reactive, type Reactive} from "vue";
import { type FloatData, FloatManager} from "./float";
import {EventEmitter} from "eventemitter3";

export type Game = {
  scores: Reactive<{
    gold: number;
  }>;
  float: Reactive<FloatData>;
  event: EventEmitter;
  update: () => void;
};

function startGame(game: Game) {
  game.event.on("update", (time: number, delta: number) => FloatManager.update(time, delta, game));

  setTimeout(game.update, 1000/60);
}

export function createGame(): Game {

  const event: EventEmitter = new EventEmitter();

  const startTime = Date.now();
  let lastTime = startTime;
  function update() {
    const delta = Date.now() - lastTime;
    lastTime = Date.now();
    event.emit("update", lastTime - startTime, delta);
    setTimeout(update, 1000/60);
  }

  const game: Game = {
    scores: reactive({
      gold: 0,
    }),
    float: reactive(FloatManager.init()),
    event,
    update
  };

  startGame(game);

  return game;
}
