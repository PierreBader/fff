<template>
    <q-page class="q-pa-md">
        <div class="text-center q-mb-lg">
            <h2>Bienvenue sur la plateforme culturelle transfrontalière</h2>
            <p>Découvrez et proposez des acteurs culturels dans votre région.</p>
            <q-btn
                v-if="!authStore.user"
                label="Se connecter"
                color="primary"
                @click="router.push('/login')"
                class="q-mt-md"
            />
            <q-btn
                v-else
                label="Voir les entités"
                color="primary"
                @click="router.push('/entities')"
                class="q-mt-md"
            />
        </div>
    </q-page>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";

import type { Database } from "@/types/database.types";

export type Entity = Database["public"]["Tables"]["entities"]["Row"];

const router = useRouter();
const authStore = useAuthStore();
</script>
