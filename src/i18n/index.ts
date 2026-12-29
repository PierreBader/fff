import { createI18n } from "vue-i18n";

import enUS from "./en-US";
import frFR from "./fr-FR";
import deDE from "./de-DE";

export const messages = {
    "en-US": enUS,
    "fr-FR": frFR,
    "de-DE": deDE,
};

export type MessageLanguages = keyof typeof messages;
export type MessageSchema = (typeof messages)["fr-FR"];
export type Locale = MessageLanguages;

const i18n = createI18n({
    legacy: false,
    locale: "fr-FR",
    messages,
});

export default i18n;
