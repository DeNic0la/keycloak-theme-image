/**
 * This file has been claimed for ownership from @oussemasahbeni/keycloakify-login-shadcn version 250004.0.20.
 * To relinquish ownership and restore this file to its original content, run the following command:
 * 
 * $ npx keycloakify own --path "login/i18n.ts" --revert
 */

import { i18nBuilder } from "@keycloakify/login-ui/i18n";
import type { ThemeName } from "../kc.gen";

/** @see: https://docs.keycloakify.dev/features/i18n */
const { I18nProvider, useI18n } = i18nBuilder
    .withThemeName<ThemeName>()
    .withCustomTranslations({
        en: {
            loginAccountTitle: "Log in to your account",
            registerTitle: "Create an account",
            email: "Email",
            noAccount: "Don't have an account?",
            doRegister: "Sign up",
            "organization.selectTitle": "Choose Your Organization",
            "organization.pickPlaceholder": "Pick an organization to continue",
            "identity-provider-login-last-used": "Last used",
            attemptedUsernameLoggingInAs: "Logging in as",
            "jungschi.home": "Home",
            "jungschi.authEyebrow": "Scouts. Faith. Community.",
            "jungschi.authDescription":
                "Log in to securely access your Jungschi services, invitations and account management.",
            "jungschi.footerRights": "All rights reserved.",
            "jungschi.toggleColorScheme": "Toggle color scheme"
        },
        de: {
            loginAccountTitle: "Bei deinem Konto anmelden",
            registerTitle: "Neues Konto erstellen",
            email: "E-Mail",
            doRegister: "Registrieren",
            noAccount: "Noch kein Konto?",
            "organization.selectTitle": "Organisation auswählen",
            "organization.pickPlaceholder": "Wähle eine Organisation aus",
            "identity-provider-login-last-used": "Zuletzt verwendet",
            attemptedUsernameLoggingInAs: "Angemeldet als",
            "jungschi.home": "Startseite",
            "jungschi.authEyebrow": "Pfadi. Glaube. Gemeinschaft.",
            "jungschi.authDescription":
                "Melde dich an, um sicher auf deine Jungschi-Dienste, Einladungen und Kontoverwaltung zuzugreifen.",
            "jungschi.footerRights": "Alle Rechte vorbehalten.",
            "jungschi.toggleColorScheme": "Farbschema umschalten"
        },
        ar: {
            loginAccountTitle: "تسجيل الدخول  إلى حسابك",
            registerTitle: "تسجيل حساب جديد",
            email: "البريد الإلكتروني",
            doRegister: "إنشاء حساب",
            noAccount: "ليس لديك حساب؟",
            "organization.selectTitle": "اختر مؤسستك",
            "organization.pickPlaceholder": "اختر مؤسسة للمتابعة",
            "identity-provider-login-last-used": "آخر استخدام",
            attemptedUsernameLoggingInAs: "تسجيل الدخول كـ",
            "jungschi.home": "الرئيسية",
            "jungschi.authEyebrow": "الكشافة. الإيمان. المجتمع.",
            "jungschi.authDescription":
                "سجّل الدخول للوصول بأمان إلى خدمات Jungschi والدعوات وإدارة الحساب.",
            "jungschi.footerRights": "جميع الحقوق محفوظة.",
            "jungschi.toggleColorScheme": "تبديل نظام الألوان"
        },
        fr: {
            loginAccountTitle: "Connectez-vous à votre compte",
            registerTitle: "Créer un nouveau compte",
            email: "E-mail",
            doRegister: "S'inscrire",
            noAccount: "Vous n'avez pas de compte?",
            "organization.selectTitle": "Choisissez Votre Organisation",
            "organization.pickPlaceholder":
                "Sélectionnez une organisation pour continuer",
            "identity-provider-login-last-used": "Dernière utilisation",
            attemptedUsernameLoggingInAs: "Se connecter en tant que",
            "jungschi.home": "Accueil",
            "jungschi.authEyebrow": "Scoutisme. Foi. Communauté.",
            "jungschi.authDescription":
                "Connectez-vous pour accéder en toute sécurité à vos services Jungschi, invitations et gestion de compte.",
            "jungschi.footerRights": "Tous droits réservés.",
            "jungschi.toggleColorScheme": "Changer le mode d'affichage"
        }
    })
    .build();

export { I18nProvider, useI18n };
