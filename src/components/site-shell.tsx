"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, ArrowUpRight, Menu, Wrench } from "lucide-react";
import { t } from "@/i18n";
import { Button } from "./ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "./ui/dialog";

const navigation = Object.entries(t.nav).map(([path, title]) => ({ href: `/${path}`, title }));

function Brand() {
  return <Link className="brand" href="/" aria-label="RIGFORGE, главная"><span className="brand-mark"><Activity size={22} strokeWidth={2.7} /></span><span>RIG<span className="text-accent">FORGE</span></span></Link>;
}

export function SiteHeader() {
  const current = usePathname();
  const isActive = (href: string) => current === href || current.startsWith(href + "/");
  return (
    <header className="site-header">
      <div className="container-shell header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Основная навигация">
          {navigation.map(({ href, title }) => <Link key={href} href={href} aria-current={isActive(href) ? "page" : undefined}>{title}</Link>)}
        </nav>
        <Button asChild size="sm" className="header-cta"><Link href="/builder"><Wrench size={15} /> {t.builder.start}</Link></Button>
        <div className="mobile-nav">
          <Dialog>
            <DialogTrigger asChild><Button variant="outline" size="icon" aria-label="Открыть меню"><Menu size={21} /></Button></DialogTrigger>
            <DialogContent>
              <DialogTitle>Навигация</DialogTitle>
              <DialogDescription>Разделы RIGFORGE</DialogDescription>
              <nav className="mobile-links" aria-label="Мобильная навигация">
                {[{ href: "/", title: "Главная" }, ...navigation].map(({ href, title }) =>
                  <DialogClose key={href} asChild><Link href={href} aria-current={isActive(href) ? "page" : undefined}>{title}<ArrowUpRight size={16} /></Link></DialogClose>
                )}
              </nav>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container-shell">
        <div className="footer-main">
          <div><Brand /><p>Платформа для сборки и апгрейда ПК.</p></div>
          <nav aria-label="Навигация в подвале">{navigation.map(({ href, title }) => <Link href={href} key={href}>{title}</Link>)}</nav>
        </div>
        <div className="footer-bottom"><span>© RIGFORGE</span><Link href="/credits">Источники изображений</Link><span>Русский · UZS</span></div>
      </div>
    </footer>
  );
}
