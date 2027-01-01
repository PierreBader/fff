<template>
    <q-page padding>
        <!-- Chargement -->
        <div v-if="loading" class="flex flex-center q-pa-xl">
            <q-spinner size="40px" color="primary" />
        </div>

        <!-- Lieu introuvable -->
        <div v-else-if="!venue" class="text-center q-pa-xl">
            <q-icon name="location_off" size="64px" color="grey-5" />

            <div class="text-h6 q-mt-md">
                {{ t("venues.notFound") }}
            </div>

            <q-btn
                flat
                color="primary"
                icon="arrow_back"
                :label="t('common.back')"
                to="/venues"
                class="q-mt-md"
            />
        </div>

        <!-- Détails -->
        <template v-else>
            <!-- En-tête -->
            <div class="row items-center q-mb-lg">
                <q-btn flat round icon="arrow_back" to="/venues" />

                <div class="text-h5 q-ml-sm">
                    {{ venue.name }}
                </div>
            </div>

            <!-- Présentation -->
            <q-card flat bordered>
                <div class="row">
                    <div class="col-12 col-md-4">
                        <q-img
                            v-if="venue.picture_large_url || venue.thumbnail_url"
                            :src="venue.picture_large_url || venue.thumbnail_url || ''"
                            ratio="1"
                            fit="cover"
                        >
                            <template #error>
                                <div class="absolute-full flex flex-center bg-grey-3">
                                    <q-icon name="location_on" size="64px" color="grey-6" />
                                </div>
                            </template>
                        </q-img>

                        <div v-else class="flex flex-center bg-grey-3" style="aspect-ratio: 1">
                            <q-icon name="location_on" size="64px" color="grey-6" />
                        </div>
                    </div>

                    <div class="col-12 col-md-8">
                        <q-card-section>
                            <div class="text-h4 q-mb-sm">
                                {{ venue.name }}
                            </div>

                            <div class="text-grey-7 q-mt-sm">
                                <q-icon name="location_on" />
                                {{ formatAddress(venue) || "—" }}
                            </div>

                            <q-separator class="q-my-md" />

                            <div class="text-subtitle1 text-weight-bold">
                                {{ t("venues.descriptionLabel") }}
                            </div>

                            <div class="q-mt-sm" style="white-space: pre-line">
                                {{ venue.description || "—" }}
                            </div>
                        </q-card-section>
                    </div>
                </div>
            </q-card>

            <!-- Informations -->
            <div class="row q-col-gutter-md q-mt-md">
                <!-- Adresse et contact -->
                <div class="col-12 col-md-6">
                    <q-card flat bordered class="full-height">
                        <q-card-section>
                            <div class="text-h6 q-mb-md">
                                {{ t("common.generalInfos") }}
                            </div>

                            <q-list separator>
                                <q-item>
                                    <q-item-section avatar>
                                        <q-icon name="home" />
                                    </q-item-section>

                                    <q-item-section>
                                        <q-item-label caption>
                                            {{ t("common.address") }}
                                        </q-item-label>

                                        <q-item-label>
                                            {{ venue.address_line_1 || "—" }}
                                        </q-item-label>

                                        <q-item-label v-if="venue.address_line_2">
                                            {{ venue.address_line_2 }}
                                        </q-item-label>
                                    </q-item-section>
                                </q-item>

                                <q-item>
                                    <q-item-section avatar>
                                        <q-icon name="markunread_mailbox" />
                                    </q-item-section>

                                    <q-item-section>
                                        <q-item-label caption>
                                            {{ t("common.postalCode") }}
                                        </q-item-label>

                                        <q-item-label>
                                            {{ venue.postal_code || "—" }}
                                        </q-item-label>
                                    </q-item-section>
                                </q-item>

                                <q-item>
                                    <q-item-section avatar>
                                        <q-icon name="location_city" />
                                    </q-item-section>

                                    <q-item-section>
                                        <q-item-label caption>
                                            {{ t("common.city") }}
                                        </q-item-label>

                                        <q-item-label>
                                            {{ venue.city || "—" }}
                                        </q-item-label>
                                    </q-item-section>
                                </q-item>

                                <q-item>
                                    <q-item-section avatar>
                                        <q-icon name="map" />
                                    </q-item-section>

                                    <q-item-section>
                                        <q-item-label caption>
                                            {{ t("common.region") }}
                                        </q-item-label>

                                        <q-item-label>
                                            {{ venue.region || "—" }}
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
                                            {{ venue.country || "—" }}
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
                                            {{ venue.phone_number || "—" }}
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
        titleKey: "venues.details",
    },
});

import { computed, onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import { useQuasar } from "quasar";
import { useI18n } from "vue-i18n";

import { useVenueStore, type Venue } from "@/stores/venues";

const route = useRoute();
const $q = useQuasar();
const { t } = useI18n();

const venueStore = useVenueStore();

const venue = ref<Venue | null>(null);
const loading = ref(false);

// Réseaux sociaux
const socialNetworks = computed(() => [
    {
        label: t("common.facebook"),
        icon: "facebook",
        url: venue.value?.facebook_url,
    },
    {
        label: t("common.instagram"),
        icon: "photo_camera",
        url: venue.value?.instagram_url,
    },
    {
        label: t("common.songkick"),
        icon: "event",
        url: venue.value?.songkick_url,
    },
    {
        label: t("common.bandsintown"),
        icon: "music_note",
        url: venue.value?.bandsintown_url,
    },
]);

// Adresse complète
function formatAddress(venue: Venue): string {
    return [
        venue.address_line_1,
        venue.address_line_2,
        venue.postal_code,
        venue.city,
        venue.region,
        venue.country,
    ]
        .filter(Boolean)
        .join(", ");
}

// Chargement du lieu
async function loadVenue() {
    loading.value = true;

    try {
        const id = String(route.params.id);

        venue.value = await venueStore.fetchVenueById(id);

        if (!venue.value) {
            $q.notify({
                type: "warning",
                message: t("venues.notFound"),
            });
        }
    } catch (error) {
        console.error(error);

        $q.notify({
            type: "negative",
            message: t("venues.cannotLoadList"),
        });
    } finally {
        loading.value = false;
    }
}

onMounted(loadVenue);
</script>
