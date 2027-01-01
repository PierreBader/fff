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
                :loading="userStore.loading"
                @click="userStore.fetchUsers(true)"
            />
        </div>

        <q-table
            :rows="users"
            :columns="columns"
            row-key="id"
            :loading="userStore.loading"
            flat
            bordered
            :no-data-label="t('users.noData')"
            :pagination="{ rowsPerPage: 20 }"
        >
            <template #body-cell-role="props">
                <q-td :props="props">
                    <q-select
                        v-if="isAdmin && props.row.id !== currentUserId"
                        v-model="props.row.role"
                        :options="roleOptions"
                        dense
                        outlined
                        emit-value
                        map-options
                        @update:model-value="(value) => updateUser(props.row, { role: value })"
                    />

                    <q-badge v-else color="primary">
                        {{ t("users.roles." + props.row.role) }}
                    </q-badge>
                </q-td>
            </template>

            <template #body-cell-actif="props" v-if="isAdmin">
                <q-td :props="props">
                    <q-toggle
                        v-model="props.row.actif"
                        :disable="props.row.id === currentUserId"
                        @update:model-value="(value) => updateUser(props.row, { actif: value })"
                    />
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

import { computed, onMounted } from "vue";
import { useQuasar } from "quasar";
import { useI18n } from "vue-i18n";
import { useUserStore, type User } from "@/stores/users";
import { useAuthStore } from "@/stores/auth";

const { t } = useI18n();

const $q = useQuasar();
const userStore = useUserStore();
const authStore = useAuthStore();

const currentUserId = computed(() => {
    return authStore.user?.id;
});

const isAdmin = computed(() => {
    return authStore.isAdmin;
});

const users = computed(() => {
    let list = userStore.users;

    if (!isAdmin.value) {
        list = list.filter((u) => u.actif);
    }
    return list;
});

const roleOptions = [
    {
        label: t("users.roles.admin"),
        value: "admin",
    },
    {
        label: t("users.roles.editor"),
        value: "editor",
    },
    {
        label: t("users.roles.reader"),
        value: "reader",
    },
];

const columns = [
    {
        name: "full_name",
        label: t("users.fullName"),
        field: "full_name",
        align: "left" as const,
    },
    {
        name: "email",
        label: t("users.email"),
        field: "email",
        align: "left" as const,
    },
    {
        name: "role",
        label: t("users.role"),
        field: "role",
        align: "left" as const,
    },
    {
        name: "actif",
        label: t("users.active"),
        field: "actif",
        align: "center" as const,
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
        await userStore.fetchUsers();
    } catch (error) {
        console.error(error);
        $q.notify({
            type: "negative",
            message: t("users.cannotLoadList"),
        });
    }
});

async function updateUser(
    user: User,
    updates: {
        role?: "admin" | "editor" | "reader";
        actif?: boolean;
    },
) {
    const previous = {
        role: user.role,
        actif: user.actif,
    };

    try {
        await userStore.updateUser(user.id, updates);

        $q.notify({
            type: "positive",
            message: t("users.updateSuccess"),
        });
    } catch (error) {
        Object.assign(user, previous);

        $q.notify({
            type: "negative",
            message: t("users.updateError"),
        });
        console.error(error);
    } finally {
        await userStore.fetchUsers(true);
    }
}
</script>
