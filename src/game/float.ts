import type {Game} from "#game/game";

export interface FloatData {
  floatValue: number | null;
  slots: ("0" | "1" | "_")[];
  generating: boolean;
  elapsedSinceLastReset: number;
}

function createSlots(): FloatData["slots"] {
  return new Array(32).fill("_");
}

function createRandomSlotValue(): "0" | "1" {
  return Math.random() < 0.5 ? "0" : "1";
}

function endGeneration(game: Game) {
  game.float.generating = false;

  const number = parseInt(game.float.slots.join(""), 2);
  const dataView = new DataView(new ArrayBuffer(4));
  dataView.setUint32(0, number);
  game.float.floatValue = dataView.getFloat32(0);
}

function updateGeneration(delta: number, game: Game) {
  const float = game.float;
  const INTERVAL = 100;
  const index = Math.floor(float.elapsedSinceLastReset / INTERVAL);
  float.elapsedSinceLastReset += delta;
  const next = Math.floor(float.elapsedSinceLastReset / INTERVAL);
  if(next > index) {
    float.slots[index] = createRandomSlotValue();
    if(next >= float.slots.length) {
      endGeneration(game);
    }
  }
}

export const FloatManager = {
  init: function (): FloatData {
    return {
      floatValue: null,
      slots: createSlots(),
      generating: false,
      elapsedSinceLastReset: 0
    };
  },
  generate: function (game: Game) {
    createSlots().forEach((newSlot, i) => {
      game.float.slots[i] = newSlot;
    });

    game.float.elapsedSinceLastReset = 0;
    game.float.generating = true;
  },
  update: function(_: number, delta: number, game: Game) {
    const float = game.float;
    if(float.generating) {
      updateGeneration(delta, game);
    }
  }
};
