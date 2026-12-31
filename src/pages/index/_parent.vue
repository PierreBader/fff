<template>
    <q-layout view="lHh lpR fFf">
        <q-header reveal elevated class="bg-primary text-white">
            <q-toolbar>
                <q-btn dense flat round icon="menu" @click="toggleLeftDrawer" />
                <q-toolbar-title>
                    <q-avatar>
                        <img src="https://cdn.quasar.dev/logo-v2/svg/logo-mono-white.svg" />
                    </q-avatar>
                    R.A.D.A.R.
                </q-toolbar-title>

                <locale-selecter />

                <div v-if="authStore.user">
                    <q-btn flat label="Déconnexion" @click="authStore.signOut()" to="/login" />
                </div>
                <div v-else>
                    <q-btn flat label="Connexion" to="/login" />
                </div>
            </q-toolbar>
        </q-header>

        <q-drawer show-if-above v-model="leftDrawerOpen" side="left" class="bg-grey-2" elevated>
            <q-list v-if="authStore.user">
                <q-item clickable to="/venues">
                    <q-item-section avatar>
                        <q-icon name="nightlife" />
                    </q-item-section>
                    <q-item-section>
                        <q-item-label>{{ t("venues.entityName") }}</q-item-label>
                        <q-item-label caption>{{ t("venues.entityDescription") }}</q-item-label>
                    </q-item-section>
                </q-item>

                <q-item clickable to="/artists">
                    <q-item-section avatar>
                        <q-icon name="mic" />
                    </q-item-section>
                    <q-item-section>
                        <q-item-label>{{ t("artists.entityName") }}</q-item-label>
                        <q-item-label caption>{{ t("artists.entityDescription") }}</q-item-label>
                    </q-item-section>
                </q-item>

                <q-item clickable to="/users">
                    <q-item-section avatar>
                        <q-icon name="people" />
                    </q-item-section>
                    <q-item-section>
                        <q-item-label>{{ t("users.entityName") }}</q-item-label>
                        <q-item-label caption>{{ t("users.entityDescription") }}</q-item-label>
                    </q-item-section>
                </q-item>

                <q-separator v-if="isAdmin" />

                <q-item-label v-if="isAdmin" header>{{ t("common.administration") }}</q-item-label>
                <q-item v-if="isAdmin" clickable to="/admin/users">
                    <q-item-section avatar>
                        <q-icon name="manage_accounts" />
                    </q-item-section>
                    <q-item-section>
                        <q-item-label>{{ t("users.entityName") }}</q-item-label>
                        <q-item-label caption>{{ t("users.adminDescription") }}</q-item-label>
                    </q-item-section>
                </q-item>
            </q-list>
        </q-drawer>

        <q-page-container>
            <router-view />
        </q-page-container>
    </q-layout>
</template>

<script setup lang="ts">
import LocaleSelecter from "@/components/LocaleSelecter.vue";
import { useAuthStore } from "@/stores/auth";
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";

const authStore = useAuthStore();
const { t } = useI18n();

const leftDrawerOpen = ref(false);

const toggleLeftDrawer = () => {
    leftDrawerOpen.value = !leftDrawerOpen.value;
};

const isAdmin = computed(() => {
    return authStore.isAdmin;
});
</script>
