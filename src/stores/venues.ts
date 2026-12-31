import { defineStore } from "pinia";
import { ref } from "vue";
import { supabase } from "@/boot/supabase";

import type { Database } from "@/types/database.types";

export type Venue = Database["public"]["Tables"]["venues"]["Row"];
export type VenueInsert = Database["public"]["Tables"]["venues"]["Insert"];
export type VenueUpdate = Database["public"]["Tables"]["venues"]["Update"];

export const useVenueStore = defineStore("venue", () => {
    const venues = ref<Venue[]>([]);
    const loading = ref(false);
    const loaded = ref(false);

    async function fetchVenues(force = false) {
        if (loaded.value && !force) return;

        loading.value = true;

        try {
            const { data, error } = await supabase.from("venues").select("*");

            if (error) throw error;

            venues.value = data ?? [];
            loaded.value = true;
        } finally {
            loading.value = false;
        }
    }

    async function createVenue(venue: VenueInsert) {
        const { data, error } = await supabase.from("venues").insert(venue)
            .select().single();

        if (error) throw error;

        venues.value.push(data);

        return data;
    }

    async function updateVenue(id: string, updates: VenueUpdate) {
        const { data, error } = await supabase
            .from("venues")
            .update({
                ...updates,
                updated_at: new Date().toISOString(),
            })
            .eq("id", id)
            .select()
            .single();

        if (error) throw error;

        const index = venues.value.findIndex((v) => v.id === id);

        if (index !== -1) {
            venues.value[index] = data;
        }

        return data;
    }

    async function deleteVenue(id: string) {
        const { error } = await supabase.from("venues").delete().eq("id", id);

        if (error) throw error;

        venues.value = venues.value.filter((v) => v.id !== id);
    }

    async function fetchVenueById(id: string): Promise<Venue | null> {
        if (!venues.value.length) {
            await fetchVenues(true);
        }

        return venues.value.find((item) => item.id === id) ?? null;
    }

    return {
        venues,
        loading,
        loaded,
        fetchVenues,
        createVenue,
        updateVenue,
        deleteVenue,
        fetchVenueById,
    };
});
