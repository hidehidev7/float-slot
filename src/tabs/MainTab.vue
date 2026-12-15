<script lang="ts" setup>
import { inject } from "vue";
import { gameKey } from "#game/injection-key";
import GenerateButton from "./MainTab/GenerateButton.vue";
import { startGeneration } from "#game/action";
import FloatSlot from "./MainTab/FloatSlot.vue";
import DecimalView from "./MainTab/DecimalView.vue";
import GoldView from "./MainTab/GoldView.vue";
import FactorView from "./MainTab/FactorView.vue";
import BaseGoldView from "./MainTab/BaseGoldView.vue";

const game = inject(gameKey)!;
</script>

<style scoped>
.wrap {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.upper-view-box {
  flex: 4;
  display: flex;
  flex-direction: row;
}

.factor-view-box {
  flex: 1;
}

.upper-right-view-box {
  flex: 2;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.score-view-box {
  flex: 1;
}

.decimal-view-box {
  flex: 2;
}

.binary-view-box {
  flex: 1;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
}

.control-panel {
  flex: 1;
}
</style>

<template>
  <div class="wrap">
    <div class="upper-view-box">
      <div class="factor-view-box">
        <BaseGoldView></BaseGoldView>
        <FactorView />
      </div>
      <div class="upper-right-view-box">
        <div class="score-view-box">
          <GoldView />
        </div>
        <div class="decimal-view-box">
          <DecimalView />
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
      <GenerateButton @click="startGeneration(game)" />
    </div>
  </div>
</template>
