import { defineBoot } from "#q-app";
import { useAuthStore } from "@/stores/auth";

export default defineBoot(async () => {
    const authStore = useAuthStore();

    await authStore.init();
});
