<#--
  This file has been claimed for ownership from @keycloakify/email-native version 260007.0.0.
  To relinquish ownership and restore this file to its original content, run the following command:
  
  $ npx keycloakify own --path "email/html/template.ftl" --revert
-->

<#macro emailLayout>
<html>
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${realmName!'Jungschi Luzern'}</title>
    <style type="text/css">
        body {
            margin: 0;
            padding: 0;
            background-color: #f5f1e8;
            color: #1f2a23;
            font-family: Inter, "Segoe UI", Arial, sans-serif;
            line-height: 1.6;
        }

        table {
            border-collapse: collapse;
        }

        a {
            color: #2f7d57;
        }

        .email-shell {
            width: 100%;
            background: linear-gradient(180deg, #f5f1e8 0%, #efe7d8 100%);
            padding: 32px 12px;
        }

        .email-card {
            width: 100%;
            max-width: 640px;
            margin: 0 auto;
            overflow: hidden;
            border: 1px solid #d8cfbf;
            border-radius: 24px;
            background: #fffdf8;
            box-shadow: 0 20px 48px rgba(41, 53, 43, 0.10);
        }

        .email-hero {
            padding: 28px 32px 20px;
            background:
                radial-gradient(circle at top right, rgba(213, 155, 61, 0.24), transparent 42%),
                radial-gradient(circle at top left, rgba(47, 125, 87, 0.18), transparent 40%),
                linear-gradient(135deg, #fffdf8 0%, #f3ecdf 100%);
            border-bottom: 1px solid #e4dbcc;
        }

        .email-kicker {
            margin: 0 0 12px;
            color: #2f7d57;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 0.18em;
            text-transform: uppercase;
        }

        .email-title {
            margin: 0;
            color: #1f2a23;
            font-size: 30px;
            font-weight: 800;
            line-height: 1.1;
        }

        .email-subtitle {
            margin: 12px 0 0;
            color: #5d665f;
            font-size: 15px;
        }

        .email-body {
            padding: 28px 32px 12px;
            color: #33413a;
            font-size: 15px;
        }

        .email-body p {
            margin: 0 0 16px;
        }

        .email-body a {
            color: #2f7d57;
            font-weight: 700;
        }

        .email-body a[href] {
            word-break: break-word;
        }

        .email-footer {
            padding: 0 32px 28px;
            color: #7a827a;
            font-size: 12px;
        }

        @media only screen and (max-width: 640px) {
            .email-shell {
                padding: 18px 8px;
            }

            .email-hero,
            .email-body,
            .email-footer {
                padding-left: 20px !important;
                padding-right: 20px !important;
            }

            .email-title {
                font-size: 24px !important;
            }
        }
    </style>
</head>
<body>
    <table role="presentation" class="email-shell" width="100%">
        <tr>
            <td align="center">
                <table role="presentation" class="email-card" width="100%">
                    <tr>
                        <td class="email-hero">
                            <p class="email-kicker">Jungschi Luzern</p>
                            <h1 class="email-title">${realmName!'Jungschi Luzern'}</h1>
                            <p class="email-subtitle">
                                Verlässliche Nachrichten rund um Anmeldung, Sicherheit und Kontoaktionen.
                            </p>
                        </td>
                    </tr>
                    <tr>
                        <td class="email-body">
                            <#nested>
                        </td>
                    </tr>
                    <tr>
                        <td class="email-footer">
                            Diese Nachricht wurde automatisch von ${realmName!'Jungschi Luzern'} versendet.
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
</#macro>
