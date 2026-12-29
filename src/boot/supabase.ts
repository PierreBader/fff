import { defineBoot } from "#q-app";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database.types";

const supabaseUrl = import.meta.env.QCLI_VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.QCLI_VITE_SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
    throw new Error(
        "Les variables d'environnement QCLI_VITE_SUPABASE_URL et QCLI_VITE_SUPABASE_KEY sont requises.",
    );
}

export const supabase = createClient<Database>(supabaseUrl, supabaseKey);

export default defineBoot(({ app }) => {
    app.provide("supabase", supabase);
});
