<script setup lang="ts">
import type { AppliedFactor } from '#game/price-factor';

const props = defineProps<{ factor: AppliedFactor, counted: boolean }>();
</script>

<style scoped>
.wrap {
    background-color: gray;

    .counted {
        background-color: white;
    }
}
</style>

<template>
    <div class="wrap" :class="{ counted: props.counted }">
        <div>{{ props.factor.ref.name }}</div>
        <div>×{{ props.factor.mult }}</div>
    </div>
</template>