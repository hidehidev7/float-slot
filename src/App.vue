<script setup lang="ts">
import MainTabVue from "#vue/tabs/MainTab";
import { provide } from "vue";
import { createGame } from "#game/game";
import { gameKey } from "#game/injection-key";

const game = createGame();
provide(gameKey, game);
</script>

<style scoped>
.screen-frame {
  position: absolute;
  inset: 0;
}

.container {
  margin: 2rem;
  height: calc(100% - 4rem);
  display: flex;
  flex-direction: column;
  justify-content: stretch;
}
</style>

<template>
  <div class="screen-frame">
    <div class="container">
      <MainTabVue />
    </div>
  </div>
</template>
