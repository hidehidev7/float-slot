<script setup lang="ts">
import MainTabVue from "#vue/tabs/MainTab";
import {provide} from "vue";
import {createGame} from "#game/game";
import {gameKey} from "#game/injection-key";

const game = createGame();
provide(gameKey, game);
</script>

<template>
  <MainTabVue />
</template>
