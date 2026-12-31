import { defineStore } from "pinia";
import { computed, ref } from "vue";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/boot/supabase";

export const useAuthStore = defineStore("auth", () => {
    const user = ref<User | null>(null);
    const session = ref<Session | null>(null);
    const loading = ref(false);

    const init = async () => {
        const { data } = await supabase.auth.getSession();
        session.value = data.session;
        user.value = data.session?.user ?? null;
        loading.value = false;

        supabase.auth.onAuthStateChange((_event, newSession) => {
            session.value = newSession;
            user.value = newSession?.user ?? null;
        });
    };

    const signIn = async (
        email: string,
        password: string,
    ) => {
        loading.value = true;

        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (error) {
                return {
                    success: false,
                    error: error.message,
                    code: error.code,
                };
            }

            return {
                success: true,
                error: null,
                data,
            };
        } finally {
            loading.value = false;
        }
    };

    const signUp = async (
        email: string,
        password: string,
        fullName: string,
    ) => {
        loading.value = true;

        try {
            const { data, error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    data: {
                        full_name: fullName,
                    },
                },
            });

            if (error) {
                return {
                    success: false,
                    error: error.message,
                    code: error.code,
                };
            }

            return {
                success: true,
                error: null,
                data,
            };
        } finally {
            loading.value = false;
        }
    };

    const signOut = async () => {
        await supabase.auth.signOut();
    };

    const isAdmin = computed(() => {
        return user.value?.app_metadata?.role === "admin";
    });

    const isEditor = computed(() => {
        return user.value?.app_metadata?.role === "editor" ||
            user.value?.app_metadata?.role === "admin";
    });

    return {
        user,
        session,
        loading,
        isAdmin,
        isEditor,
        init,
        signIn,
        signUp,
        signOut,
    };
});
