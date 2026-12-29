import { defineStore } from "pinia";
import { ref } from "vue";
import { Lang } from "quasar";
import i18n, { type Locale } from "@/i18n";

import quasarFr from "quasar/lang/fr";
import quasarEn from "quasar/lang/en-US";
import quasarDe from "quasar/lang/de-DE";

const DEFAULT_LOCALE: Locale = "fr-FR";

const quasarLangs = {
    "fr-FR": quasarFr,
    "en-US": quasarEn,
    "de-DE": quasarDe,
};

export const useLocaleStore = defineStore("locale", () => {
    const locale = ref<Locale>(DEFAULT_LOCALE);

    const setLocale = (newLocale: Locale) => {
        locale.value = newLocale;

        i18n.global.locale.value = newLocale;

        Lang.set(quasarLangs[newLocale] as Parameters<typeof Lang.set>[0]);

        localStorage.setItem("locale", newLocale);
    };

    const init = () => {
        const storedLocale = localStorage.getItem("locale");

        const newLocale: Locale =
            storedLocale && Object.hasOwn(quasarLangs, storedLocale)
                ? (storedLocale as Locale)
                : DEFAULT_LOCALE;

        setLocale(newLocale);
    };

    return {
        locale,
        init,
        setLocale,
    };
});
