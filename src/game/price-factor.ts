import {FloatObject} from "./float";
import type {Game} from "./game";

export interface PriceFactor {
  name: string;
  count: (float: number) => number;
  mult: number;
}

export interface AppliedFactor {
  ref: PriceFactor;
  count: number;
  mult: number;
}

const PRICE_FACTORS: PriceFactor[] = [
  {
    name: "７！",
    count: (float: number) => {
      const str = FloatObject.get.valueInString(float);
      const numOnly = str
        .split("")
        .filter((str) => str.match(/\d/))
        .join("");
      const matchResult = numOnly.match(/(?:^|[^7])7([^7]|$)/g);
      return matchResult?.length ?? 0;
    },
    mult: 2,
  },
  {
    name: "７７！",
    count: (float: number) => {
      const str = FloatObject.get.valueInString(float);
      const numOnly = str
        .split("")
        .filter((str) => str.match(/\d/))
        .join("");
      const matchResult = numOnly.match(/(?:^|[^7])77(?:[^7]|$)/g);
      return matchResult?.length ?? 0;
    },
    mult: 22,
  },
];

function getFactor(float: number): AppliedFactor[] {
  return PRICE_FACTORS.map((data) => {
    const count = data.count(float);
    return {
      mult: 1 + (data.mult - 1) * count,
      count,
      ref: data,
    };
  });
}

function calculateBaseGold(float: number) {
  const formula = (v1: number, v2: number) =>
    10 + Math.pow(v1, 0.15) / (1 - v2 / max) / 2 ** 10;
  const max = 2 ** 128;
  if (Math.abs(float) === Infinity) return formula(max, 3.402823466e38);
  const ranged = Math.min(Math.abs(float), max);
  return formula(ranged, ranged);
}

export const PriceFactor = {
  getFactor,
  calculateBaseGold,
};
