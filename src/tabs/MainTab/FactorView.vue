<script setup lang="ts">
import { gameKey } from '#game/injection-key';
import type { AppliedFactor } from '#game/price-factor';
import { inject } from 'vue';
import FactorRow from './FactorRow.vue';

const game = inject(gameKey)!;
function counted(factors: AppliedFactor[]) {
    return factors.filter(factor => factor.count > 0);
}
function uncounted(factors: AppliedFactor[]) {
    return factors.filter(factor => factor.count == 0);
}
</script>

<template>
    <div v-for="factor of uncounted(game.factors.value).toReversed()">
        <FactorRow :factor :counted="false" />
    </div>
    <div v-for="factor of counted(game.factors.value).toReversed()">
        <FactorRow :factor :counted="true" />
    </div>
</template>
