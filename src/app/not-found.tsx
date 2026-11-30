import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/page-heading";

export default function NotFound() {
  return <div className="container-shell page-space"><PageHeading label="Ошибка 404" title="Страница не найдена" description="Проверьте адрес или вернитесь на главную." /><Button asChild><Link href="/"><ArrowLeft size={17} /> На главную</Link></Button></div>;
}
