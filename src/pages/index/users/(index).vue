<template>
    <q-page padding>
        <div class="row items-center justify-between q-mb-lg">
            <div>
                <div class="text-h4">{{ t("users.entityDescription") }}</div>
            </div>

            <q-btn
                flat
                round
                icon="refresh"
                :loading="userStore.publicLoading"
                @click="userStore.fetchPublicUsers(true)"
            />
        </div>

        <q-table
            :rows="userStore.publicUsers"
            :columns="columns"
            row-key="id"
            :loading="userStore.publicLoading"
            flat
            bordered
            :no-data-label="t('users.noData')"
            :pagination="{ rowsPerPage: 20 }"
        >
            <template #body-cell-role="props">
                <q-td :props="props">
                    <q-badge color="primary">
                        {{ t("users.roles." + props.row.role) }}
                    </q-badge>
                </q-td>
            </template>

            <template #body-cell-created_at="props">
                <q-td :props="props">
                    {{ new Date(props.row.created_at).toLocaleDateString("fr-FR") }}
                </q-td>
            </template>
        </q-table>
    </q-page>
</template>

<script setup lang="ts">
definePage({
    meta: {
        titleKey: "users.entityName",
    },
});

import { onMounted } from "vue";
import { useQuasar } from "quasar";
import { useI18n } from "vue-i18n";
import { useUserStore } from "@/stores/users";

const { t } = useI18n();

const $q = useQuasar();
const userStore = useUserStore();

const columns = [
    {
        name: "full_name",
        label: t("users.fullName"),
        field: "full_name",
        align: "left" as const,
    },
    {
        name: "role",
        label: t("users.role"),
        field: "role",
        align: "left" as const,
    },
    {
        name: "created_at",
        label: t("users.createdAt"),
        field: "created_at",
        align: "left" as const,
    },
];

onMounted(async () => {
    try {
        await userStore.fetchPublicUsers();
    } catch (error) {
        console.error(error);
        $q.notify({
            type: "negative",
            message: t("users.cannotLoadList"),
        });
    }
});
</script>
