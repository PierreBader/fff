<template>
    <q-page padding>
        <div class="row items-center justify-between q-mb-lg">
            <div>
                <div class="text-h4">{{ t("venues.entityName") }}</div>
                <div class="text-grey-7">{{ t("venues.entityDescription") }}</div>
            </div>

            <div>
                <q-btn
                    color="primary"
                    icon="add"
                    v-if="isEditor"
                    :label="t('venues.insert')"
                    @click="openCreate"
                />

                <q-btn
                    flat
                    round
                    icon="refresh"
                    :loading="venueStore.loading"
                    @click="venueStore.fetchVenues(true)"
                />
            </div>
        </div>

        <div class="row q-mb-md">
            <q-input
                v-model="filter"
                outlined
                dense
                clearable
                :placeholder="t('venues.search')"
                class="col-12 col-md-4"
            >
                <template #prepend>
                    <q-icon name="search" />
                </template>
            </q-input>
        </div>

        <!-- Tableau -->
        <q-table
            :rows="venueStore.venues"
            :columns="columns"
            :loading="venueStore.loading"
            :filter="filter"
            row-key="id"
            flat
            bordered
            separator="horizontal"
            :no-data-label="t('venues.noData')"
            :pagination="{ rowsPerPage: 20 }"
        >
            <template #body-cell-name="props">
                <q-td :props="props">
                    <div
                        class="row items-center no-wrap q-gutter-sm cursor-pointer"
                        @click="router.push(`/venues/${props.row.id}`)"
                    >
                        <q-avatar rounded size="48px">
                            <q-img
                                v-if="props.row.thumbnail_url || props.row.picture_large_url"
                                :src="props.row.thumbnail_url || props.row.picture_large_url"
                                fit="cover"
                            />
                            <q-icon v-else name="music_note" color="grey-6" />
                        </q-avatar>

                        <div class="text-weight-medium">
                            {{ props.row.name }}
                        </div>
                    </div>
                </q-td>
            </template>

            <template #body-cell-city="props">
                <q-td :props="props">
                    {{ props.row.city || "—" }}
                </q-td>
            </template>

            <template #body-cell-country="props">
                <q-td :props="props">
                    {{ props.row.country || "—" }}
                </q-td>
            </template>

            <template #body-cell-phone="props">
                <q-td :props="props">
                    {{ props.row.phone_number || "—" }}
                </q-td>
            </template>

            <template #body-cell-actions="props">
                <q-td :props="props">
                    <q-btn
                        v-if="isEditor"
                        flat
                        round
                        dense
                        icon="edit"
                        color="primary"
                        @click="openEdit(props.row)"
                    >
                        <q-tooltip>{{ t("common.modify") }}</q-tooltip>
                    </q-btn>
                </q-td>
            </template>
        </q-table>

        <q-dialog v-model="dialogOpen" persistent>
            <q-card style="width: 850px; max-width: 95vw">
                <q-form @submit.prevent="saveVenue">
                    <q-card-section class="row items-center">
                        <div class="text-h6">{{ dialogTitle }}</div>
                        <q-space />
                        <q-btn icon="close" flat round dense v-close-popup :disable="saving" />
                    </q-card-section>

                    <q-separator />

                    <q-card-section class="q-gutter-md scroll" style="max-height: 70vh">
                        <div class="text-subtitle1 text-weight-bold">
                            {{ t("common.generalInfos") }}
                        </div>

                        <q-input
                            v-model="form.name"
                            :label="t('venues.nameLabel')"
                            required
                            outlined
                            dense
                            maxlength="255"
                            :rules="[(val) => !!val?.trim() || t('venues.nameMandatory')]"
                            lazy-rules
                        />

                        <q-input
                            v-model="form.description"
                            :label="t('venues.descriptionLabel')"
                            type="textarea"
                            outlined
                            autogrow
                        />

                        <q-separator />

                        <div class="text-subtitle1 text-weight-bold">{{ t("common.images") }}</div>

                        <q-input
                            v-model="form.picture_large_url"
                            :label="t('common.pictureLargeURL')"
                            outlined
                            dense
                            type="url"
                        />

                        <q-input
                            v-model="form.thumbnail_url"
                            :label="t('common.thumbnailURL')"
                            outlined
                            dense
                            type="url"
                        />

                        <q-img
                            v-if="form.thumbnail_url || form.picture_large_url"
                            :src="form.thumbnail_url || form.picture_large_url"
                            style="max-width: 180px; height: 110px"
                            fit="cover"
                            class="rounded-borders"
                        />

                        <q-separator />

                        <div class="text-subtitle1 text-weight-bold">{{ t("common.address") }}</div>

                        <q-input
                            v-model="form.address_line_1"
                            :label="t('common.addressLine1')"
                            outlined
                            dense
                        />

                        <q-input
                            v-model="form.address_line_2"
                            :label="t('common.addressLine2')"
                            outlined
                            dense
                        />

                        <div class="row q-col-gutter-md">
                            <div class="col-12 col-sm-4">
                                <q-input
                                    v-model="form.postal_code"
                                    :label="t('common.postalCode')"
                                    outlined
                                    dense
                                />
                            </div>

                            <div class="col-12 col-sm-8">
                                <q-input
                                    v-model="form.city"
                                    :label="t('common.city')"
                                    outlined
                                    dense
                                />
                            </div>
                        </div>

                        <div class="row q-col-gutter-md">
                            <div class="col-12 col-sm-6">
                                <q-input
                                    v-model="form.region"
                                    :label="t('common.region')"
                                    outlined
                                    dense
                                />
                            </div>

                            <div class="col-12 col-sm-6">
                                <q-input
                                    v-model="form.country"
                                    :label="t('common.country')"
                                    outlined
                                    dense
                                />
                            </div>
                        </div>

                        <q-input
                            v-model="form.country_code"
                            :label="t('common.countryCode')"
                            outlined
                            dense
                            maxlength="2"
                        />

                        <q-input
                            v-model="form.phone_number"
                            :label="t('common.phone')"
                            outlined
                            dense
                            type="tel"
                        />

                        <q-separator />

                        <div class="text-subtitle1 text-weight-bold">
                            {{ t("common.socialNetworks") }}
                        </div>

                        <q-input
                            v-model="form.facebook_url"
                            :label="t('common.facebook')"
                            outlined
                            dense
                            type="url"
                        />

                        <q-input
                            v-model="form.instagram_url"
                            :label="t('common.instagram')"
                            outlined
                            dense
                            type="url"
                        />

                        <q-input
                            v-model="form.songkick_url"
                            :label="t('common.songkick')"
                            outlined
                            dense
                            type="url"
                        />

                        <q-input
                            v-model="form.bandsintown_url"
                            :label="t('common.bandsintown')"
                            outlined
                            dense
                            type="url"
                        />
                    </q-card-section>

                    <q-separator />

                    <!-- Actions -->
                    <q-card-actions align="right" class="q-pa-md">
                        <q-btn
                            flat
                            :label="t('common.cancel')"
                            color="grey-7"
                            v-close-popup
                            :disable="saving"
                        />

                        <q-btn
                            type="submit"
                            color="primary"
                            icon="save"
                            :label="t('common.save')"
                            :loading="saving"
                        />
                    </q-card-actions>
                </q-form>
            </q-card>
        </q-dialog>
    </q-page>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from "vue";
import { useQuasar } from "quasar";
import { useI18n } from "vue-i18n";

import { useVenueStore, type Venue, type VenueInsert } from "@/stores/venues";
import { useAuthStore } from "@/stores/auth";
import { useRouter } from "vue-router";

const router = useRouter();

const $q = useQuasar();
const venueStore = useVenueStore();
const authStore = useAuthStore();
const { t } = useI18n();

// Recherche
const filter = ref("");

// Edition
const dialogOpen = ref(false);
const saving = ref(false);
const editingId = ref<string | null>(null);

const isEditing = computed(() => editingId.value !== null);

const dialogTitle = computed(() => (isEditing.value ? t("venues.update") : t("venues.insert")));

// Modèle du formulaire
interface VenueForm {
    name: string;
    description: string;
    picture_large_url: string;
    thumbnail_url: string;
    address_line_1: string;
    address_line_2: string;
    postal_code: string;
    city: string;
    region: string;
    country: string;
    country_code: string;
    phone_number: string;
    facebook_url: string;
    instagram_url: string;
    songkick_url: string;
    bandsintown_url: string;
}

function emptyForm(): VenueForm {
    return {
        name: "",
        description: "",
        picture_large_url: "",
        thumbnail_url: "",
        address_line_1: "",
        address_line_2: "",
        postal_code: "",
        city: "",
        region: "",
        country: "",
        country_code: "",
        phone_number: "",
        facebook_url: "",
        instagram_url: "",
        songkick_url: "",
        bandsintown_url: "",
    };
}

const form = reactive<VenueForm>(emptyForm());

const columns = [
    {
        name: "name",
        label: t("common.name"),
        field: (row: Venue) => row.name ?? "",
        align: "left" as const,
        sortable: true,
    },
    {
        name: "city",
        label: t("common.city"),
        field: (row: Venue) => row.city ?? "",
        align: "left" as const,
        sortable: true,
    },
    {
        name: "country",
        label: t("common.country"),
        field: (row: Venue) => row.country ?? "",
        align: "left" as const,
        sortable: true,
    },
    {
        name: "phone",
        label: t("common.phone"),
        field: (row: Venue) => row.phone_number ?? "",
        align: "left" as const,
    },
    {
        name: "actions",
        label: "",
        field: "id",
        align: "right" as const,
    },
];

onMounted(async () => {
    try {
        await venueStore.fetchVenues();
    } catch (error) {
        console.error(error);

        $q.notify({
            type: "negative",
            message: t("venues.cannotLoadList"),
        });
    }
});

const isEditor = computed(() => {
    return authStore.isEditor;
});

function openCreate() {
    editingId.value = null;
    Object.assign(form, emptyForm());
    dialogOpen.value = true;
}

function openEdit(venue: Venue) {
    editingId.value = venue.id;

    Object.assign(form, {
        name: venue.name ?? "",
        description: venue.description ?? "",
        picture_large_url: venue.picture_large_url ?? "",
        thumbnail_url: venue.thumbnail_url ?? "",
        address_line_1: venue.address_line_1 ?? "",
        address_line_2: venue.address_line_2 ?? "",
        postal_code: venue.postal_code ?? "",
        city: venue.city ?? "",
        region: venue.region ?? "",
        country: venue.country ?? "",
        country_code: venue.country_code ?? "",
        phone_number: venue.phone_number ?? "",
        facebook_url: venue.facebook_url ?? "",
        instagram_url: venue.instagram_url ?? "",
        songkick_url: venue.songkick_url ?? "",
        bandsintown_url: venue.bandsintown_url ?? "",
    });

    dialogOpen.value = true;
}

function buildPayload(): VenueInsert {
    const clean = (value: string) => value.trim() || null;

    return {
        name: clean(form.name) || "",
        description: clean(form.description),
        picture_large_url: clean(form.picture_large_url),
        thumbnail_url: clean(form.thumbnail_url),
        address_line_1: clean(form.address_line_1),
        address_line_2: clean(form.address_line_2),
        postal_code: clean(form.postal_code),
        city: clean(form.city),
        region: clean(form.region),
        country: clean(form.country),
        country_code: clean(form.country_code),
        phone_number: clean(form.phone_number),
        facebook_url: clean(form.facebook_url),
        instagram_url: clean(form.instagram_url),
        songkick_url: clean(form.songkick_url),
        bandsintown_url: clean(form.bandsintown_url),
    };
}

async function saveVenue() {
    if (!form.name.trim()) return;

    saving.value = true;

    try {
        const payload = buildPayload();

        if (editingId.value) {
            await venueStore.updateVenue(editingId.value, payload);
        } else {
            await venueStore.createVenue(payload);
        }

        dialogOpen.value = false;

        $q.notify({
            type: "positive",
            message: isEditing.value ? t("venues.updateSuccess") : t("venues.createSuccess"),
        });
    } catch (error) {
        console.error(error);

        $q.notify({
            type: "negative",
            message: t("common.errorSaving"),
        });
    } finally {
        saving.value = false;
    }
}
/*
// Adresse lisible
function formatAddress(venue: Venue) {
    return [venue.address_line_1, venue.postal_code, venue.city, venue.country]
        .filter(Boolean)
        .join(", ");
}
*/
</script>
