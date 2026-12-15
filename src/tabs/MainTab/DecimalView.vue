<script setup lang="ts">
import { FloatObject } from "#game/float";
import { gameKey } from "#game/injection-key";
import { computed, inject } from "vue";

const game = inject(gameKey)!;

const valueFromSlots = computed((): number | undefined => {
  if (game.float.slots.filter(char => char !== "_").length === 0) {
    return undefined;
  } else {
    const tempSlotStr = game.float.slots.map(char => char === "_" ? FloatObject.createRandomSlotValue() : char).join("");
    return FloatObject.get.floatFromBinaryStr(tempSlotStr);
  }
})

const display = computed(() => {
  if (valueFromSlots.value === undefined) return "_";
  else return FloatObject.get.valueInString(valueFromSlots.value);
});
</script>

<style scoped>
.decimal-view {
  font-size: 5vw;
  font-family: serif;
  text-align: center;
}
</style>

<template>
  <div class="decimal-view">
    {{ display }}
    <slot></slot>
  </div>
</template>
