<template>
    <q-dialog v-model="showSignUp" persistent>
        <q-card class="signup-card">
            <q-card-section class="hero">
                <div class="row items-start justify-between no-wrap">
                    <div class="col">
                        <q-icon name="public" size="38px" class="q-mb-md" />
                        <div class="text-h4 text-weight-bold">
                            {{ t("auth.signUpTitle") }}
                        </div>
                        <div class="text-subtitle1 q-mt-sm">
                            {{ t("auth.signUpIntro") }}
                        </div>
                    </div>

                    <q-btn
                        flat
                        round
                        dense
                        icon="close"
                        color="white"
                        @click="showSignUp = false"
                        aria-label="Close"
                    />
                </div>
            </q-card-section>

            <q-card-section class="q-px-lg q-pt-lg">
                <div class="text-h6 text-weight-medium q-mb-xs">
                    {{ t("auth.createAccount") }}
                </div>
                <div class="text-body2 text-grey-7 q-mb-lg">
                    {{ t("auth.signUpFormIntro") }}
                </div>

                <q-form @submit.prevent="handleSignUp">
                    <q-input
                        v-model="fullName"
                        :label="t('auth.fullName')"
                        outlined
                        rounded
                        maxlength="100"
                        autocomplete="name"
                        :rules="[
                            (val) => !!val?.trim() || t('auth.missingFields'),
                            (val) => val.trim().length >= 2 || t('auth.fullNameMinLength'),
                            (val) => val.trim().length <= 100 || t('auth.fullNameMaxLength'),
                        ]"
                        lazy-rules
                        class="q-mb-md"
                    >
                        <template #prepend>
                            <q-icon name="person_outline" />
                        </template>
                    </q-input>

                    <q-input
                        v-model="signupEmail"
                        :label="t('auth.email')"
                        type="email"
                        outlined
                        rounded
                        autocomplete="email"
                        :rules="[
                            (val) => !!val || t('auth.missingFields'),
                            (val) =>
                                /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) || t('auth.invalidEmail'),
                        ]"
                        lazy-rules
                        class="q-mb-md"
                    >
                        <template #prepend>
                            <q-icon name="mail_outline" />
                        </template>
                    </q-input>

                    <q-input
                        v-model="signupPassword"
                        :label="t('auth.password')"
                        type="password"
                        outlined
                        rounded
                        autocomplete="new-password"
                        :rules="[
                            (val) => !!val || t('auth.missingFields'),
                            (val) => val.length >= 8 || t('auth.passwordMinLength'),
                            (val) => /[a-zA-Z]/.test(val) || t('auth.passwordMustContainLetter'),
                            (val) => /[0-9]/.test(val) || t('auth.passwordMustContainNumber'),
                        ]"
                        lazy-rules
                        class="q-mb-lg"
                    >
                        <template #prepend>
                            <q-icon name="lock_outline" />
                        </template>
                    </q-input>

                    <q-btn
                        :label="t('auth.createAccount')"
                        type="submit"
                        color="primary"
                        unelevated
                        rounded
                        size="lg"
                        class="full-width"
                        :loading="loading"
                        icon-right="arrow_forward"
                    />
                </q-form>
            </q-card-section>

            <!-- Informations complémentaires -->
            <q-card-section class="q-px-lg q-pt-none q-pb-lg">
                <div class="row items-center justify-center q-gutter-sm text-grey-7">
                    <q-icon name="mark_email_read" size="18px" />
                    <div class="text-caption">
                        {{ t("auth.signUpEmailNotice") }}
                    </div>
                </div>
            </q-card-section>
        </q-card>
    </q-dialog>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useAuthStore } from "@/stores/auth";
import { useQuasar } from "quasar";

import { useI18n } from "vue-i18n";

const { t } = useI18n({ useScope: "global" });
const $q = useQuasar();

const authStore = useAuthStore();

const signupEmail = ref("");
const signupPassword = ref("");

const fullName = ref("");
const showSignUp = defineModel<boolean>({ required: true });
const loading = ref(false);

function notifyError(message: string) {
    $q.notify({
        type: "negative",
        message,
        position: "top",
        timeout: 4000,
    });
}

async function handleSignUp() {
    if (!fullName.value || !signupEmail.value || !signupPassword.value) {
        notifyError(t("auth.missingFields"));
        return;
    }

    if (signupPassword.value.length < 8) {
        notifyError(t("auth.passwordMinLength"));
        return;
    }

    loading.value = true;

    try {
        const result = await authStore.signUp(
            signupEmail.value,
            signupPassword.value,
            fullName.value,
        );

        if (!result.success) {
            if (result.code === "user_already_exists") {
                notifyError(t("auth.emailAlreadyExists"));
            } else {
                notifyError(t("auth.signupError"));
            }

            return;
        }

        $q.notify({
            type: "positive",
            message: t("auth.confirmYourMail"),
            position: "top",
        });

        showSignUp.value = false;
    } catch (error) {
        console.error(error);
        notifyError(t("auth.signupError"));
    } finally {
        loading.value = false;
    }
}
</script>

<style scoped>
.signup-card {
    width: 560px;
}
</style>
