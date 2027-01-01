<template>
    <q-page padding>
        <!-- Chargement -->
        <div v-if="loading" class="flex flex-center q-pa-xl">
            <q-spinner size="40px" color="primary" />
        </div>

        <!-- Artiste introuvable -->
        <div v-else-if="!artist" class="text-center q-pa-xl">
            <q-icon name="person_off" size="64px" color="grey-5" />
            <div class="text-h6 q-mt-md">
                {{ t("artists.notFound") }}
            </div>

            <q-btn
                flat
                color="primary"
                icon="arrow_back"
                :label="t('common.back')"
                to="/artists"
                class="q-mt-md"
            />
        </div>

        <!-- Détails -->
        <template v-else>
            <!-- En-tête -->
            <div class="row items-center q-mb-lg">
                <q-btn flat round icon="arrow_back" to="/artists" />

                <div class="text-h5 q-ml-sm">
                    {{ artist.name }}
                </div>
            </div>

            <!-- Présentation -->
            <q-card flat bordered>
                <div class="row">
                    <div class="col-12 col-md-4">
                        <q-img
                            v-if="artist.picture_large_url || artist.thumbnail_url"
                            :src="artist.picture_large_url || artist.thumbnail_url || ''"
                            ratio="1"
                            fit="cover"
                        >
                            <template #error>
                                <div class="absolute-full flex flex-center bg-grey-3">
                                    <q-icon name="music_note" size="64px" color="grey-6" />
                                </div>
                            </template>
                        </q-img>
                    </div>

                    <div class="col-12 col-md-8">
                        <q-card-section>
                            <div class="text-h4 q-mb-sm">
                                {{ artist.name }}
                            </div>

                            <div class="text-subtitle1 text-primary">
                                {{ artist.style || "—" }}
                            </div>

                            <div class="text-grey-7 q-mt-sm">
                                <q-icon name="location_on" />
                                {{
                                    [artist.city, artist.country].filter(Boolean).join(", ") || "—"
                                }}
                            </div>

                            <q-separator class="q-my-md" />

                            <div class="text-subtitle1 text-weight-bold">
                                {{ t("venues.descriptionLabel") }}
                            </div>

                            <div class="q-mt-sm" style="white-space: pre-line">
                                {{ artist.description || "—" }}
                            </div>
                        </q-card-section>
                    </div>
                </div>
            </q-card>

            <!-- Informations -->
            <div class="row q-col-gutter-md q-mt-md">
                <div class="col-12 col-md-6">
                    <q-card flat bordered class="full-height">
                        <q-card-section>
                            <div class="text-h6 q-mb-md">
                                {{ t("common.generalInfos") }}
                            </div>

                            <q-list separator>
                                <q-item>
                                    <q-item-section avatar>
                                        <q-icon name="location_city" />
                                    </q-item-section>
                                    <q-item-section>
                                        <q-item-label caption>
                                            {{ t("common.city") }}
                                        </q-item-label>
                                        <q-item-label>
                                            {{ artist.city || "—" }}
                                        </q-item-label>
                                    </q-item-section>
                                </q-item>

                                <q-item>
                                    <q-item-section avatar>
                                        <q-icon name="public" />
                                    </q-item-section>
                                    <q-item-section>
                                        <q-item-label caption>
                                            {{ t("common.country") }}
                                        </q-item-label>
                                        <q-item-label>
                                            {{ artist.country || "—" }}
                                        </q-item-label>
                                    </q-item-section>
                                </q-item>

                                <q-item>
                                    <q-item-section avatar>
                                        <q-icon name="phone" />
                                    </q-item-section>
                                    <q-item-section>
                                        <q-item-label caption>
                                            {{ t("common.phone") }}
                                        </q-item-label>
                                        <q-item-label>
                                            {{ artist.phone_number || "—" }}
                                        </q-item-label>
                                    </q-item-section>
                                </q-item>
                            </q-list>
                        </q-card-section>
                    </q-card>
                </div>

                <!-- Réseaux sociaux -->
                <div class="col-12 col-md-6">
                    <q-card flat bordered class="full-height">
                        <q-card-section>
                            <div class="text-h6 q-mb-md">
                                {{ t("common.socialNetworks") }}
                            </div>

                            <q-list separator>
                                <q-item
                                    v-for="social in socialNetworks"
                                    :key="social.label"
                                    :disable="!social.url"
                                    clickable
                                    tag="a"
                                    :href="social.url || undefined"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <q-item-section avatar>
                                        <q-icon :name="social.icon" />
                                    </q-item-section>

                                    <q-item-section>
                                        {{ social.label }}
                                    </q-item-section>

                                    <q-item-section side>
                                        <q-icon name="open_in_new" />
                                    </q-item-section>
                                </q-item>
                            </q-list>
                        </q-card-section>
                    </q-card>
                </div>
            </div>
        </template>
    </q-page>
</template>

<script setup lang="ts">
definePage({
    meta: {
        titleKey: "artists.details",
    },
});

import { computed, onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import { useQuasar } from "quasar";
import { useI18n } from "vue-i18n";

import { useArtistStore, type Artist } from "@/stores/artists";

const route = useRoute();
const $q = useQuasar();
const { t } = useI18n();

const artistStore = useArtistStore();

const artist = ref<Artist | null>(null);
const loading = ref(false);

const socialNetworks = computed(() => [
    {
        label: t("common.facebook"),
        icon: "facebook",
        url: artist.value?.facebook_url,
    },
    {
        label: t("common.instagram"),
        icon: "photo_camera",
        url: artist.value?.instagram_url,
    },
    {
        label: t("common.songkick"),
        icon: "event",
        url: artist.value?.songkick_url,
    },
    {
        label: t("common.bandsintown"),
        icon: "music_note",
        url: artist.value?.bandsintown_url,
    },
]);

async function loadArtist() {
    loading.value = true;

    try {
        const id = String(route.params.id);

        artist.value = await artistStore.fetchArtistById(id);

        if (!artist.value) {
            $q.notify({
                type: "warning",
                message: t("artists.notFound"),
            });
        }
    } finally {
        loading.value = false;
    }
}

onMounted(loadArtist);
</script>
