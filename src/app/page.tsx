import Image from "next/image";
import { publicAsset } from "@/lib/public-asset";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Boxes, CircuitBoard, Cpu, Gamepad2, Layers3, Monitor, ShieldCheck, SlidersHorizontal, Wallet, Wrench, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MotionReveal } from "@/components/motion-reveal";
import { presets } from "@/data/presets";
import { BuildCard } from "@/features/presets/build-card";
import { t } from "@/i18n";

const advantages = [
  { icon: ShieldCheck, title: "Совместимость на ходу", description: "Проверяй сокеты, тип памяти, габариты и питание, пока подбираешь детали." },
  { icon: Wallet, title: "Бюджет под контролем", description: "Видишь, сколько стоит каждый компонент и во сколько обойдётся сборка целиком." },
  { icon: Zap, title: "Мощность с запасом", description: "Оцени нагрузку и подбери блок питания с ориентировочным запасом." },
];

const steps = [
  { icon: Boxes, title: "Выбери комплектующие", description: "Начни с процессора, видеокарты или любой детали, которая уже есть у тебя." },
  { icon: CircuitBoard, title: "Устрани конфликты", description: "Конфигуратор укажет, какие детали стоит заменить и почему." },
  { icon: Layers3, title: "Сохрани и сравни", description: "Создай несколько вариантов и сравни цену, состав и расчётную нагрузку." },
];

const goals = [
  { icon: Gamepad2, title: "Игры в Full HD", text: "Киберспорт и повседневные игры", id: "spark" },
  { icon: Monitor, title: "Игры в 1440p", text: "Больше деталей на экране", id: "pulse" },
  { icon: Layers3, title: "Монтаж и 3D", text: "Работа с тяжёлыми проектами", id: "studio" },
  { icon: Cpu, title: "Игры в 4K", text: "Высокое разрешение и запас мощности", id: "apex" },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container-shell hero-grid">
          <MotionReveal className="hero-copy" immediate>
            <p className="eyebrow"><span /> ПЛАТФОРМА ДЛЯ СБОРКИ ПК</p>
            <h1>Собери ПК <em>без компромиссов.</em></h1>
            <p className="hero-description">{t.site.description}</p>
            <div className="hero-actions">
              <Button asChild size="lg"><Link href="/builder">{t.builder.start}<ArrowRight size={19} /></Link></Button>
              <Button asChild size="lg" variant="outline"><Link href="/builds">Посмотреть готовые сборки</Link></Button>
            </div>
          </MotionReveal>
          <div className="hero-visual">
            <Image src={publicAsset("/images/pc-hero.webp")} fill preload alt="Чёрный игровой ПК с прозрачной боковой панелью и голубой подсветкой" sizes="(max-width: 800px) 100vw, 55vw" />
            <div className="hero-visual-note"><span className="icon-box"><Cpu size={21} /></span><strong>Пример игровой сборки</strong></div>
          </div>
          <div className="hero-bottom"><a href="#advantages"><ArrowDown size={17} /> ВОЗМОЖНОСТИ ПЛАТФОРМЫ</a></div>
        </div>
      </section>

      <section className="section container-shell" id="advantages">
        <MotionReveal className="section-heading">
          <p className="eyebrow"><span /> ВОЗМОЖНОСТИ</p>
          <h2>Уверенность в каждой детали</h2>
        </MotionReveal>
        <div className="card-grid">{advantages.map(({ icon: Icon, title, description }) =>
          <article className="feature-card" key={title}><span className="icon-box"><Icon size={22} /></span><h3>{title}</h3><p>{description}</p></article>
        )}</div>
      </section>

      <section className="section section-lined" id="how">
        <div className="container-shell">
          <MotionReveal className="section-heading">
            <p className="eyebrow"><span /> КОНФИГУРАТОР</p><h2>От списка деталей до сборки</h2>
          </MotionReveal>
          <div className="card-grid">{steps.map(({ icon: Icon, title, description }, index) =>
            <article className="step-card" key={title}><div><span className="icon-box"><Icon size={22} /></span><span className="mono">0{index + 1}</span></div><h3>{title}</h3><p>{description}</p></article>
          )}</div>
        </div>
      </section>

      <section className="section container-shell">
        <MotionReveal className="section-heading section-heading-action">
          <div><p className="eyebrow"><span /> ГОТОВЫЕ КОНФИГУРАЦИИ</p><h2>С чего начать сборку</h2></div>
          <Button variant="outline" asChild><Link href="/builds">Все сборки <ArrowUpRight size={17} /></Link></Button>
        </MotionReveal>
        <div className="card-grid">{presets.slice(0, 3).map((preset) => <BuildCard key={preset.id} preset={preset} />)}</div>
      </section>

      <section className="section section-lined">
        <div className="container-shell">
          <MotionReveal className="section-heading"><p className="eyebrow"><span /> ВЫБОР ПО ЗАДАЧЕ</p><h2>Что ты хочешь делать на ПК?</h2></MotionReveal>
          <div className="goal-grid">{goals.map(({ icon: Icon, title, text, id }) => (
            <Link className="goal-card" href={`/builds#${id}`} key={id}><Icon size={23} /><ArrowUpRight size={17} /><h3>{title}</h3><p>{text}</p></Link>
          ))}</div>
        </div>
      </section>

      <section className="section container-shell">
        <div className="upgrade-banner">
          <Image src={publicAsset("/images/pc-interior.webp")} alt="" fill sizes="(max-width: 700px) 95vw, 58vw" />
          <div>
            <p className="eyebrow"><span /> АПГРЕЙД</p><h2>Обнови свой ПК</h2>
            <p>Укажи текущую сборку, задачу и бюджет. RIGFORGE подберёт совместимые варианты замены из каталога.</p>
            <Button asChild variant="outline"><Link href="/upgrade"><SlidersHorizontal size={17} /> Подобрать апгрейд</Link></Button>
          </div>
        </div>
      </section>

      <section className="section section-lined final-cta">
        <div className="container-shell">
          <MotionReveal><span className="icon-box"><Wrench size={24} /></span><h2>Каким будет твой следующий ПК?</h2>
            <Button asChild size="lg"><Link href="/builder">{t.builder.start} <ArrowRight size={18} /></Link></Button>
          </MotionReveal>
        </div>
      </section>
    </>
  );
}
