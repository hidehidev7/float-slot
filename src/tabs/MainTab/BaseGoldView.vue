<script setup lang="ts">
import { FloatManager } from '#game/float';
import { gameKey } from '#game/injection-key';
import { PriceFactor } from '#game/price-factor';
import { computed, inject } from 'vue';

const game = inject(gameKey)!;
const baseGold = computed((): (number | undefined) => {
    if (game.float.floatObject) {
        return PriceFactor.calculateBaseGold(game.float.floatObject.value);
    } else {
        return undefined;
    }
});
</script>

<style scoped>
.wrap {
    display: flex;
    flex-direction: row;
}
</style>

<template>
    <div class="wrap">
        <div>基礎値:</div>
        <div>{{ baseGold }}</div>
    </div>
</template>