import { defineStore } from "pinia";
import { ref } from "vue";
import { supabase } from "@/boot/supabase";

import type { Database } from "@/types/database.types";

export type Artist = Database["public"]["Tables"]["artists"]["Row"];
export type ArtistInsert = Database["public"]["Tables"]["artists"]["Insert"];
export type ArtistUpdate = Database["public"]["Tables"]["artists"]["Update"];

export const useArtistStore = defineStore("artists", () => {
    const artists = ref<Artist[]>([]);
    const loading = ref(false);
    const loaded = ref(false);

    async function fetchArtists(force = false) {
        if (loaded.value && !force) return;

        loading.value = true;

        try {
            const { data, error } = await supabase.from("artists").select("*");

            if (error) throw error;

            artists.value = data ?? [];
            loaded.value = true;
        } finally {
            loading.value = false;
        }
    }

    async function createArtist(artist: ArtistInsert) {
        const { data, error } = await supabase.from("artists").insert(artist)
            .select().single();

        if (error) throw error;

        artists.value.push(data);

        return data;
    }

    async function updateArtist(id: string, updates: ArtistUpdate) {
        const { data, error } = await supabase
            .from("artists")
            .update({
                ...updates,
                updated_at: new Date().toISOString(),
            })
            .eq("id", id)
            .select()
            .single();

        if (error) throw error;

        const index = artists.value.findIndex((v) => v.id === id);

        if (index !== -1) {
            artists.value[index] = data;
        }

        return data;
    }

    async function deleteArtist(id: string) {
        const { error } = await supabase.from("artists").delete().eq("id", id);

        if (error) throw error;

        artists.value = artists.value.filter((v) => v.id !== id);
    }

    async function fetchArtistById(id: string): Promise<Artist | null> {
        if (!artists.value.length) {
            await fetchArtists(true);
        }

        return artists.value.find((item) => item.id === id) ?? null;
    }

    return {
        artists,
        loading,
        loaded,
        fetchArtists,
        createArtist,
        updateArtist,
        deleteArtist,
        fetchArtistById,
    };
});
