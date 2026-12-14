<script lang="ts" setup>
import {inject} from "vue";
import {gameKey} from "#game/injection-key";
import GenerateButton from "./MainTab/GenerateButton.vue";
import {generate} from "#game/action";
import FloatSlot from "./MainTab/FloatSlot.vue";
import DecimalView from "./MainTab/DecimalView.vue";

const game = inject(gameKey)!;
</script>

<style scoped>
.upper-view-box {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  height: 50%;
}

.binary-view-box {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
}
</style>

<template>
  <div class="upper-view-box">
    <div class="factor-view-box"></div>
    <div class="upper-right-view-box">
      <div class="score-view-box">
        {{ game.scores.gold }}
      </div>
      <div class="decimal-view-box">
        <DecimalView>{{ game.float.floatValue }}</DecimalView>
      </div>
    </div>
  </div>
  <div class="binary-view-box">
    <div v-for="floatSlot in game.float.slots.slice(0, 16)">
      <FloatSlot>{{ floatSlot }}</FloatSlot>
    </div>
  </div>
  <div class="binary-view-box">
    <div v-for="floatSlot in game.float.slots.slice(16, 32)">
      <FloatSlot>{{ floatSlot }}</FloatSlot>
    </div>
  </div>
  <div class="control-panel">
    <GenerateButton @click="generate(game)" />
  </div>
</template>
