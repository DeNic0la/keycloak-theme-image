/**
 * This file has been claimed for ownership from @oussemasahbeni/keycloakify-login-shadcn version 250004.0.20.
 * To relinquish ownership and restore this file to its original content, run the following command:
 * 
 * $ npx keycloakify own --path "login/components/ui/ThemeToggle.tsx" --revert
 */

import { Moon, Sun } from "lucide-react";
import { useTheme } from '../../../components/ThemeProvider';
import { Button } from "../../../components/ui/button";
import { useI18n } from "../../i18n";

export function ModeToggle() {
    const { theme, setTheme } = useTheme();
    const { msgStr } = useI18n();

    const toggleTheme = () => {
        if (theme === "light") {
            setTheme("dark");
        } else {
            setTheme("light");
        }
    };

    return (
        <Button
            variant="outline"
            size="icon"
            aria-label={msgStr("jungschi.toggleColorScheme")}
            onClick={toggleTheme}
        >
            <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        </Button>
    );
}
