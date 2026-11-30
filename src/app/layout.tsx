import type { Metadata } from "next";
import { Toaster } from "sonner";
import "@fontsource-variable/manrope";

import "./globals.css";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { locale, t } from "@/i18n";

export const metadata: Metadata = {
  title: { default: "RIGFORGE — конфигуратор ПК", template: "%s · RIGFORGE" },
  description: t.site.description,
  openGraph: { siteName: "RIGFORGE", locale: "ru_UZ", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={locale} className="dark">
      <body>
        <a href="#main" className="skip-link">{t.site.skip}</a>
        <SiteHeader />
        <main id="main" tabIndex={-1}>{children}</main>
        <SiteFooter />
        <Toaster theme="dark" position="top-right" richColors closeButton toastOptions={{ closeButtonAriaLabel: "Закрыть уведомление" }} />
      </body>
    </html>
  );
}
