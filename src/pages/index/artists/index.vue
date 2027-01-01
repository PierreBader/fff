<template>
    <q-page padding>
        <div class="row items-center justify-between q-mb-lg">
            <div>
                <div class="text-h4">{{ t("artists.entityDescription") }}</div>
            </div>

            <div>
                <q-btn
                    color="primary"
                    icon="add"
                    v-if="isEditor"
                    :label="t('artists.insert')"
                    @click="openCreate"
                />

                <q-btn
                    flat
                    round
                    icon="refresh"
                    :loading="artistStore.loading"
                    @click="artistStore.fetchArtists(true)"
                />
            </div>
        </div>

        <div class="row q-mb-md">
            <q-input
                v-model="filter"
                outlined
                dense
                clearable
                :placeholder="t('artists.search')"
                class="col-12 col-md-4"
            >
                <template #prepend>
                    <q-icon name="search" />
                </template>
            </q-input>
        </div>

        <!-- Tableau -->
        <q-table
            :rows="artists"
            :columns="columns"
            :loading="artistStore.loading"
            :filter="filter"
            row-key="id"
            flat
            bordered
            separator="horizontal"
            :no-data-label="t('artists.noData')"
            :pagination="{ rowsPerPage: 20 }"
        >
            <template #body-cell-name="props">
                <q-td :props="props">
                    <div
                        class="row items-center no-wrap q-gutter-sm cursor-pointer"
                        @click="router.push(`/artists/${props.row.id}`)"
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
                        flat
                        round
                        dense
                        icon="edit"
                        color="primary"
                        v-if="isAdmin"
                        @click="openEdit(props.row)"
                    >
                        <q-tooltip>{{ t("common.modify") }}</q-tooltip>
                    </q-btn>
                </q-td>
            </template>
        </q-table>

        <q-dialog v-model="dialogOpen" persistent>
            <q-card style="width: 850px; max-width: 95vw">
                <q-form @submit.prevent="saveArtist">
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
                            :label="t('artists.nameLabel')"
                            required
                            outlined
                            dense
                            maxlength="255"
                            :rules="[(val) => !!val?.trim() || t('artists.nameMandatory')]"
                            lazy-rules
                        />

                        <q-input
                            v-model="form.style"
                            :label="t('artists.style')"
                            required
                            outlined
                            dense
                            maxlength="255"
                            :rules="[(val) => !!val?.trim() || t('artists.styleMandatory')]"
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

                        <div class="text-subtitle1 text-weight-bold">{{ t("artists.origin") }}</div>

                        <q-input v-model="form.city" :label="t('common.city')" outlined dense />

                        <q-input
                            v-model="form.country"
                            :label="t('common.country')"
                            outlined
                            dense
                        />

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
definePage({
    meta: {
        titleKey: "artists.entityName",
    },
});

import { computed, onMounted, reactive, ref } from "vue";
import { useQuasar } from "quasar";
import { useI18n } from "vue-i18n";

import { useArtistStore, type Artist, type ArtistInsert } from "@/stores/artists";
import { useAuthStore } from "@/stores/auth";
import { useRouter } from "vue-router";

const router = useRouter();

const $q = useQuasar();
const artistStore = useArtistStore();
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

interface ArtistForm {
    name: string;
    style: string;
    description: string;
    picture_large_url: string;
    thumbnail_url: string;
    city: string;
    country: string;
    country_code: string;
    phone_number: string;
    facebook_url: string;
    instagram_url: string;
    songkick_url: string;
    bandsintown_url: string;
    actif: boolean;
}

function emptyForm(): ArtistForm {
    return {
        name: "",
        style: "",
        description: "",
        picture_large_url: "",
        thumbnail_url: "",
        city: "",
        country: "",
        country_code: "",
        phone_number: "",
        facebook_url: "",
        instagram_url: "",
        songkick_url: "",
        bandsintown_url: "",
        actif: true,
    };
}

const form = reactive<ArtistForm>(emptyForm());

const columns = [
    {
        name: "name",
        label: t("common.name"),
        field: (row: Artist) => row.name ?? "",
        align: "left" as const,
        sortable: true,
    },
    {
        name: "style",
        label: t("artists.style"),
        field: (row: Artist) => row.style ?? "",
        align: "left" as const,
        sortable: true,
    },
    {
        name: "city",
        label: t("common.city"),
        field: (row: Artist) => row.city ?? "",
        align: "left" as const,
        sortable: true,
    },
    {
        name: "country",
        label: t("common.country"),
        field: (row: Artist) => row.country ?? "",
        align: "left" as const,
        sortable: true,
    },
    {
        name: "phone",
        label: t("common.phone"),
        field: (row: Artist) => row.phone_number ?? "",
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
        await artistStore.fetchArtists();
    } catch (error) {
        console.error(error);

        $q.notify({
            type: "negative",
            message: t("artists.cannotLoadList"),
        });
    }
});

const isAdmin = computed(() => {
    return authStore.isAdmin;
});

const isEditor = computed(() => {
    return authStore.isEditor;
});

const artists = computed(() => {
    let list = artistStore.artists;

    if (!isAdmin.value) {
        list = list.filter((u) => u.actif);
    }
    return list;
});

function openCreate() {
    editingId.value = null;
    Object.assign(form, emptyForm());
    dialogOpen.value = true;
}

function openEdit(artist: Artist) {
    editingId.value = artist.id;

    Object.assign(form, {
        name: artist.name ?? "",
        style: artist.style ?? "",
        description: artist.description ?? "",
        picture_large_url: artist.picture_large_url ?? "",
        thumbnail_url: artist.thumbnail_url ?? "",
        city: artist.city ?? "",
        country: artist.country ?? "",
        country_code: artist.country_code ?? "",
        phone_number: artist.phone_number ?? "",
        facebook_url: artist.facebook_url ?? "",
        instagram_url: artist.instagram_url ?? "",
        songkick_url: artist.songkick_url ?? "",
        bandsintown_url: artist.bandsintown_url ?? "",
        actif: artist.actif,
    });

    dialogOpen.value = true;
}

function buildPayload(): ArtistInsert {
    const clean = (value: string) => value.trim() || null;

    return {
        name: clean(form.name) || "",
        style: clean(form.style),
        description: clean(form.description),
        picture_large_url: clean(form.picture_large_url),
        thumbnail_url: clean(form.thumbnail_url),
        city: clean(form.city),
        country: clean(form.country),
        country_code: clean(form.country_code),
        phone_number: clean(form.phone_number),
        facebook_url: clean(form.facebook_url),
        instagram_url: clean(form.instagram_url),
        songkick_url: clean(form.songkick_url),
        bandsintown_url: clean(form.bandsintown_url),
        actif: form.actif,
    };
}

async function saveArtist() {
    if (!form.name.trim()) return;

    saving.value = true;

    try {
        const payload = buildPayload();

        if (editingId.value) {
            await artistStore.updateArtist(editingId.value, payload);
        } else {
            await artistStore.createArtist(payload);
        }

        dialogOpen.value = false;

        $q.notify({
            type: "positive",
            message: isEditing.value ? t("artists.updateSuccess") : t("artists.createSuccess"),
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
