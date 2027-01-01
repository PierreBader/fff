<template>
    <q-select
        v-model="locale"
        :options="localeOptions"
        :label="t('lang.label')"
        borderless
        emit-value
        map-options
        @update:model-value="localeStore.setLocale"
    />
</template>

<script setup lang="ts">
import { storeToRefs } from "pinia";
import { computed } from "vue";
import { useI18n } from "vue-i18n";

import { useLocaleStore } from "@/stores/locale";

const localeStore = useLocaleStore();

const { locale } = storeToRefs(localeStore);

const { t } = useI18n({ useScope: "global" });

const localeOptions = computed(() => [
    { value: "fr-FR", label: t("lang.fr-FR") },
    { value: "de-DE", label: t("lang.de-DE") },
    { value: "en-US", label: t("lang.en-US") },
]);
</script>
<style>
.q-select {
    min-width: 150px;
}

.hero .q-field__label,
.hero .q-select__dropdown-icon,
.hero .q-select__selected-value {
    color: white;
}
</style>
