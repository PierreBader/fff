import { defineStore } from "pinia";
import { ref } from "vue";
import { supabase } from "@/boot/supabase";

import type { Database } from "@/types/database.types";

export type User = Database["public"]["Tables"]["users"]["Row"];

export type PublicUser = Database["public"]["Views"]["public_users"]["Row"];

export type UserRole = "admin" | "editor" | "reader";

export const useUserStore = defineStore("user", () => {
    const users = ref<User[]>([]);
    const loading = ref(false);
    const loaded = ref(false);
    const publicUsers = ref<PublicUser[]>([]);
    const publicLoading = ref(false);
    const publicLoaded = ref(false);

    async function fetchUsers(force = false) {
        if (loaded.value && !force) return;

        loading.value = true;

        try {
            const { data, error } = await supabase.from("users").select("*");

            if (error) throw error;

            users.value = data ?? [];
            loaded.value = true;
        } finally {
            loading.value = false;
        }
    }

    async function fetchPublicUsers(force = false) {
        if (publicLoaded.value && !force) return;

        publicLoading.value = true;

        try {
            const { data, error } = await supabase
                .from("public_users")
                .select("*");

            if (error) throw error;

            publicUsers.value = data ?? [];
            publicLoaded.value = true;
        } finally {
            publicLoading.value = false;
        }
    }

    async function updateUser(
        id: string,
        updates: {
            role?: UserRole;
            actif?: boolean;
        },
    ) {
        const { data, error } = await supabase.functions.invoke(
            "update-user",
            {
                body: {
                    id,
                    ...updates,
                },
            },
        );

        if (error) throw error;

        const index = users.value.findIndex((user) => user.id === id);

        if (index !== -1) {
            users.value[index] = {
                ...users.value[index],
                ...data.user,
            };
        }

        return users.value[index];
    }

    return {
        users,
        loading,
        loaded,
        fetchUsers,
        updateUser,
        publicUsers,
        publicLoading,
        publicLoaded,
        fetchPublicUsers,
    };
});
