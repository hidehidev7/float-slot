<script setup lang="ts">
import { gameKey } from '#game/injection-key';
import { inject } from 'vue';

const game = inject(gameKey)!;
</script>

<style scoped>
.view {
    text-align: center;
}
</style>

<template>
    <div class="view">
        {{ game.scores.gold }}◆
    </div>
</template>