<template>
    <q-card class="login-card fixed-center">
        <q-card-section class="hero">
            <div class="row items-start justify-between">
                <div>
                    <q-icon name="public" size="38px" class="q-mb-md" />
                    <div class="text-h4 text-weight-bold">
                        {{ t("auth.loginTitle") }}
                    </div>
                </div>
                <locale-selecter />
            </div>
        </q-card-section>

        <q-card-section class="q-pa-lg">
            <q-form @submit.prevent="handleSubmit">
                <q-input
                    v-model="loginEmail"
                    :label="t('auth.email')"
                    type="email"
                    outlined
                    rounded
                    autocomplete="email"
                    :rules="[
                        (val) => !!val || t('auth.missingFields'),
                        (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) || t('auth.invalidEmail'),
                    ]"
                    lazy-rules
                    class="q-mb-md"
                >
                    <template #prepend>
                        <q-icon name="mail_outline" />
                    </template>
                </q-input>

                <q-input
                    v-model="loginPassword"
                    :label="t('auth.password')"
                    type="password"
                    outlined
                    rounded
                    autocomplete="current-password"
                    :rules="[(val) => !!val || t('auth.missingFields')]"
                    lazy-rules
                    class="q-mb-lg"
                >
                    <template #prepend>
                        <q-icon name="lock_outline" />
                    </template>
                </q-input>

                <q-btn
                    :label="t('auth.loginSubmit')"
                    type="submit"
                    color="primary"
                    unelevated
                    rounded
                    size="lg"
                    class="full-width"
                    :loading="loading"
                    icon-right="login"
                />
            </q-form>

            <div class="row items-center q-my-lg">
                <q-separator class="col" />
                <span class="q-px-md text-caption text-grey-6">
                    {{ t("auth.or") }}
                </span>
                <q-separator class="col" />
            </div>

            <div class="text-center q-mb-md">
                <div class="text-subtitle2 text-weight-medium">
                    {{ t("auth.noAccount") }}
                </div>
                <div class="text-body2 text-grey-7 q-mt-xs">
                    {{ t("auth.signUpInvitation") }}
                </div>
            </div>

            <q-btn
                :label="t('auth.signUp')"
                @click="showSignUp = true"
                color="secondary"
                outline
                rounded
                size="lg"
                class="full-width"
                icon="person_add"
            />
        </q-card-section>
    </q-card>

    <sign-up-dialog v-model="showSignUp" />
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useAuthStore } from "@/stores/auth";
import { useQuasar } from "quasar";

import LocaleSelecter from "@/components/LocaleSelecter.vue";
import SignUpDialog from "@/components/SignUpDialog.vue";

import { useI18n } from "vue-i18n";

const emit = defineEmits(["login"]);

const { t } = useI18n({ useScope: "global" });
const $q = useQuasar();

const authStore = useAuthStore();

const loginEmail = ref("");
const loginPassword = ref("");

const showSignUp = ref(false);
const loading = ref(false);

function notifyError(message: string) {
    $q.notify({
        type: "negative",
        message,
        position: "top",
        timeout: 4000,
    });
}

async function handleSubmit() {
    if (!loginEmail.value || !loginPassword.value) {
        notifyError(t("auth.missingFields"));
        return;
    }

    loading.value = true;

    try {
        const result = await authStore.signIn(loginEmail.value, loginPassword.value);

        if (!result.success) {
            if (result.code === "invalid_credentials") {
                notifyError(t("auth.invalidCredentials"));
            } else {
                notifyError(t("auth.loginError"));
            }

            return;
        }

        emit("login");
    } catch (error) {
        console.error(error);
        notifyError(t("auth.loginError"));
    } finally {
        loading.value = false;
    }
}
</script>

<style scoped>
.login-card {
    width: 460px;
}
</style>

<style>
.q-dialog__inner > .q-card,
.q-card {
    border-radius: 2em;
    max-width: calc(100vw - 32px);
    max-height: 90vh;
    overflow-y: auto;
    box-shadow: 0 8px 35px rgba(0, 0, 0, 0.12);
}

.hero {
    padding: 32px;
    color: white;
    background: linear-gradient(135deg, var(--q-primary), var(--radar-primary-dark));
}

@media (max-width: 600px) {
    .q-card {
        width: 100%;
        max-width: calc(100vw - 24px);
    }

    .hero {
        padding: 24px;
    }
}
</style>
