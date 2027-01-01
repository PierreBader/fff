<template>
    <q-layout view="lHh LpR fFf">
        <q-header reveal elevated class="bg-primary text-white">
            <q-toolbar>
                <q-btn dense flat round icon="menu" @click="toggleLeftDrawer" />
                <q-toolbar-title>
                    <q-avatar class="logoRadar">R.</q-avatar>
                    {{ toolbarTitle }}
                </q-toolbar-title>
            </q-toolbar>
        </q-header>

        <q-drawer show-if-above v-model="leftDrawerOpen" side="left" class="bg-grey-2" elevated>
            <q-scroll-area
                style="height: calc(100% - 150px); margin-top: 150px; border-right: 1px solid #ddd"
            >
                <q-item-label header>R.A.D.A.R.</q-item-label>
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
                            <q-item-label caption>{{
                                t("artists.entityDescription")
                            }}</q-item-label>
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

                    <q-item-label v-if="isAdmin" header>{{
                        t("common.administration")
                    }}</q-item-label>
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
            </q-scroll-area>

            <div class="absolute-bottom q-pb-lg">
                <q-list>
                    <q-separator />

                    <q-item>
                        <q-item-section avatar>
                            <q-icon name="language" />
                        </q-item-section>
                        <q-item-section>
                            <locale-selecter />
                        </q-item-section>
                    </q-item>

                    <q-item>
                        <q-item-section avatar> </q-item-section>
                        <q-item-section>
                            <q-btn
                                flat
                                :label="t('auth.logout')"
                                @click="authStore.signOut()"
                                icon="logout"
                                to="/login"
                            />
                        </q-item-section>
                    </q-item>
                </q-list>
            </div>
            <RadarBackground class="absolute-top" style="height: 150px; width: 100%" minimized />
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
import RadarBackground from "@/components/RadarBackground.vue";
import { useRoute } from "vue-router";

const route = useRoute();

const authStore = useAuthStore();
const { t } = useI18n();

const leftDrawerOpen = ref(false);

const toggleLeftDrawer = () => {
    leftDrawerOpen.value = !leftDrawerOpen.value;
};

const isAdmin = computed(() => {
    return authStore.isAdmin;
});

const toolbarTitle = computed(() => {
    const key = String(route.meta.titleKey);
    console.log(route.meta);

    return t(key);
});
</script>

<style lang="css">
.logoRadar {
    background-color: black;
    color: white;
    border-radius: 5px;
}
.drawerHeaderCenter {
    top: 100px;
    position: relative;
    text-align: center;
    font-size: 20px;
    font-weight: 400;
    font-family: Arial, Helvetica, sans-serif;
}
</style>
