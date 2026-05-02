/**
 * This file has been claimed for ownership from @oussemasahbeni/keycloakify-login-shadcn version 250004.0.20.
 * To relinquish ownership and restore this file to its original content, run the following command:
 *
 * $ npx keycloakify own --path "login/components/Template/Template.tsx" --revert
 */

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { ModeToggle } from "@/login/components/ui/ThemeToggle";
import { redirectUrlOrigin } from "@/login/shared/redirectUrlOrigin";
import { kcSanitize } from "@keycloakify/login-ui/kcSanitize";
import { useKcClsx } from "@keycloakify/login-ui/useKcClsx";
import { useSetClassName } from "keycloakify/tools/useSetClassName";
import { RotateCcw, User } from "lucide-react";
import type { ReactNode } from "react";
import { useEffect } from "react";
import { FiHome } from "react-icons/fi";
import { useI18n } from "../../i18n";
import { useKcContext } from "../../KcContext";
import { Languages } from "../ui/Langauges";
import { useInitializeTemplate } from "./useInitializeTemplate";

const APP_NAME = "Jungschi Luzern";

export function Template(props: {
    displayInfo?: boolean;
    displayMessage?: boolean;
    displayRequiredFields?: boolean;
    headerNode: ReactNode;
    socialProvidersNode?: ReactNode;
    infoNode?: ReactNode;
    documentTitle?: string;
    bodyClassName?: string;
    children: ReactNode;
}) {
    const {
        displayInfo = false,
        displayMessage = true,
        displayRequiredFields = false,
        headerNode,
        socialProvidersNode = null,
        infoNode = null,
        documentTitle,
        bodyClassName,
        children
    } = props;

    const { kcContext } = useKcContext();

    const { auth, url, message, isAppInitiatedAction } = kcContext;

    const { msg, msgStr, enabledLanguages } = useI18n();

    const { kcClsx } = useKcClsx();

    useEffect(() => {
        document.title =
            documentTitle ??
            msgStr("loginTitle", kcContext.realm.displayName || kcContext.realm.name);
    }, [documentTitle, kcContext.realm.displayName, kcContext.realm.name, msgStr]);

    useSetClassName({
        qualifiedName: "html",
        className: kcClsx("kcHtmlClass")
    });

    useSetClassName({
        qualifiedName: "body",
        className: bodyClassName ?? kcClsx("kcBodyClass")
    });

    useInitializeTemplate();

    const currentYear = new Date().getFullYear();

    return (
        <div className="jungschi-shell">
            <header className="jungschi-header">
                <nav className="jungschi-menubar" aria-label={APP_NAME}>
                    <a
                        className="jungschi-brand"
                        href={kcContext.client?.baseUrl ?? redirectUrlOrigin}
                    >
                        <span className="jungschi-brand-mark" aria-hidden="true">
                            J
                        </span>
                        <span>{APP_NAME}</span>
                    </a>

                    <div className="jungschi-nav-actions">
                        <Button type="button" variant="outline" size="sm" asChild>
                            <a href={kcContext.client?.baseUrl ?? redirectUrlOrigin}>
                                <FiHome />
                                <span className="hidden sm:inline">Home</span>
                            </a>
                        </Button>

                        {kcContext.darkMode !== false && <ModeToggle />}

                        {enabledLanguages.length > 1 && <Languages />}
                    </div>
                </nav>
            </header>

            <main className="jungschi-main">
                <section className="jungschi-auth-panel" aria-label={msgStr("loginAccountTitle")}>
                    <div className="jungschi-auth-copy">
                        <p className="jungschi-eyebrow">Pfadi. Glaube. Gemeinschaft.</p>
                        <h2>{APP_NAME}</h2>
                        <p>
                            Melde dich an, um sicher auf deine Jungschi-Dienste, Einladungen
                            und Kontoverwaltung zuzugreifen.
                        </p>
                    </div>

                    <Card className="jungschi-card">
                        <CardHeader className="jungschi-card-header">
                            <CardTitle className="jungschi-card-title">
                                {(() => {
                                    const node = !(
                                        auth !== undefined &&
                                        auth.showUsername &&
                                        !auth.showResetCredentials
                                    ) ? (
                                        <h1>{headerNode}</h1>
                                    ) : (
                                        <div
                                            id="kc-username"
                                            className="flex items-center justify-between gap-2"
                                        >
                                            <div className="flex gap-4 items-center">
                                                <User className="text-muted-foreground size-6" />

                                                <div className="flex flex-col gap-0.5">
                                                    <span className="text-xs font-normal text-muted-foreground">
                                                        {msgStr("attemptedUsernameLoggingInAs")}
                                                    </span>
                                                    <label
                                                        className="font-semibold text-lg"
                                                        id="kc-attempted-username"
                                                    >
                                                        {auth.attemptedUsername}
                                                    </label>
                                                </div>
                                            </div>

                                            <TooltipProvider>
                                                <Tooltip>
                                                    <TooltipTrigger asChild>
                                                        <Button
                                                            variant="outline"
                                                            size="icon"
                                                            asChild
                                                        >
                                                            <a
                                                                id="reset-login"
                                                                href={url.loginRestartFlowUrl}
                                                                aria-label={msgStr(
                                                                    "restartLoginTooltip"
                                                                )}
                                                            >
                                                                <RotateCcw className="size-4" />
                                                            </a>
                                                        </Button>
                                                    </TooltipTrigger>
                                                    <TooltipContent>
                                                        <p>{msg("restartLoginTooltip")}</p>
                                                    </TooltipContent>
                                                </Tooltip>
                                            </TooltipProvider>
                                        </div>
                                    );

                                    if (displayRequiredFields) {
                                        return (
                                            <div className="flex items-center justify-between gap-2">
                                                <div>{node}</div>
                                                <div>
                                                    <span className="subtitle">
                                                        <span className="text-red-500">*</span>
                                                        {msg("requiredFields")}
                                                    </span>
                                                </div>
                                            </div>
                                        );
                                    }

                                    return node;
                                })()}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="jungschi-card-content">
                            <div id="kc-content" className="space-y-4">
                                {displayMessage &&
                                    message !== undefined &&
                                    (message.type !== "warning" ||
                                        !isAppInitiatedAction) && (
                                        <Alert variant={message.type}>
                                            <AlertDescription>
                                                <span
                                                    dangerouslySetInnerHTML={{
                                                        __html: kcSanitize(message.summary)
                                                    }}
                                                />
                                            </AlertDescription>
                                        </Alert>
                                    )}
                                {socialProvidersNode}
                                {children}
                                {auth !== undefined &&
                                    auth.showTryAnotherWayLink && (
                                        <form
                                            id="kc-select-try-another-way-form"
                                            action={url.loginAction}
                                            method="post"
                                        >
                                            <div className={kcClsx("kcFormGroupClass")}>
                                                <input
                                                    type="hidden"
                                                    name="tryAnotherWay"
                                                    value="on"
                                                />

                                                <Button
                                                    type="button"
                                                    className="w-full"
                                                    variant="outline"
                                                    asChild
                                                >
                                                    <a
                                                        href="#"
                                                        id="try-another-way"
                                                        onClick={event => {
                                                            document.forms[
                                                                "kc-select-try-another-way-form" as never
                                                            ].submit();
                                                            event.preventDefault();
                                                            return false;
                                                        }}
                                                    >
                                                        {msg("doTryAnotherWay")}
                                                    </a>
                                                </Button>
                                            </div>
                                        </form>
                                    )}
                                {displayInfo && (
                                    <div className="text-center text-sm">{infoNode}</div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </section>
            </main>

            <footer className="jungschi-footer">
                <p>
                    © {currentYear} {APP_NAME}. Alle Rechte vorbehalten.
                </p>
            </footer>
        </div>
    );
}
