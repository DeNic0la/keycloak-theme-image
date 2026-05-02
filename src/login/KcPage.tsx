/**
 * This file has been claimed for ownership from @oussemasahbeni/keycloakify-login-shadcn version 250004.0.20.
 * To relinquish ownership and restore this file to its original content, run the following command:
 * 
 * $ npx keycloakify own --path "login/KcPage.tsx" --revert
 */

import { useExclusiveAppInstanceEffect } from "@keycloakify/login-ui/tools/useExclusiveAppInstanceEffect";
import { KcClsxProvider } from "@keycloakify/login-ui/useKcClsx";
import type { ReactNode } from "react";
import { assert } from "tsafe/assert";
import { type KcContext, KcContextProvider } from "./KcContext";
import { I18nProvider, useI18n } from "./i18n";
import { PageIndex } from "./pages/PageIndex";
import { useStyleLevelCustomization } from "./styleLevelCustomization";

export default function KcPage(props: { kcContext: KcContext }) {
    const { kcContext } = props;

    return (
        <KcContextProvider kcContext={kcContext}>
            <I18nProvider kcContext={kcContext}>
                <StyleLevelCustomization>
                    <LocalizedPage />
                </StyleLevelCustomization>
            </I18nProvider>
        </KcContextProvider>
    );
}

function LocalizedPage() {
    const { isFetchingTranslations } = useI18n();

    if (isFetchingTranslations) {
        return null;
    }

    return <PageIndex />;
}

function StyleLevelCustomization(props: { children: ReactNode }) {
    const { children } = props;

    const { doUseDefaultCss, classes, loadCustomStylesheet, Provider } =
        useStyleLevelCustomization();

    useExclusiveAppInstanceEffect({
        effectId: "loadCustomStylesheet",
        isEnabled: loadCustomStylesheet !== undefined,
        effect: () => {
            assert(loadCustomStylesheet !== undefined);
            loadCustomStylesheet();
        }
    });

    return (
        <KcClsxProvider doUseDefaultCss={doUseDefaultCss} classes={classes}>
            {Provider === undefined ? children : <Provider>{children}</Provider>}
        </KcClsxProvider>
    );
}
