import { defineBoot } from "#q-app";
import { useLocaleStore } from "@/stores/locale";

export default defineBoot(() => {
    const localeStore = useLocaleStore();
    localeStore.init();
});
