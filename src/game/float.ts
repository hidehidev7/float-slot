import type {Game} from "#game/game";
import {computed} from "vue";
import {putNewFloat} from "./action";

export interface FloatObject {
  value: number;
}

export interface FloatData {
  floatObject: null | FloatObject;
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

function getFloatFromBinaryStr(str: string) {
  const number = parseInt(str, 2);
  const dataView = new DataView(new ArrayBuffer(4));
  dataView.setUint32(0, number);
  return dataView.getFloat32(0);
}

function completeGeneration(game: Game) {
  game.float.generating = false;
  const floatObject: FloatObject = {
    value: getFloatFromBinaryStr(game.float.slots.join("")),
  };
  putNewFloat(floatObject, game);
}

function updateGeneration(delta: number, game: Game) {
  const float = game.float;
  const INTERVAL = 50;
  const index = Math.floor(float.elapsedSinceLastReset / INTERVAL);
  float.elapsedSinceLastReset += delta;
  const next = Math.floor(float.elapsedSinceLastReset / INTERVAL);
  if (next > index) {
    float.slots[index] = createRandomSlotValue();
    if (next >= float.slots.length) {
      completeGeneration(game);
    }
  }
}

export const FloatObject = {
  get: {
    valueInString: function (value: number) {
      return value.toPrecision(8);
    },
    floatFromBinaryStr: getFloatFromBinaryStr,
  },
  createRandomSlotValue,
};

export const FloatManager = {
  init: function (): FloatData {
    return {
      floatObject: null,
      slots: createSlots(),
      generating: false,
      elapsedSinceLastReset: 0,
    };
  },
  generate: function (game: Game) {
    createSlots().forEach((newSlot, i) => {
      game.float.slots[i] = newSlot;
    });

    game.float.elapsedSinceLastReset = 0;
    game.float.generating = true;
  },
  update: function (_: number, delta: number, game: Game) {
    const float = game.float;
    if (float.generating) {
      updateGeneration(delta, game);
    }
  },
};
