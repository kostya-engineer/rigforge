import type { Preset } from "@/domain/types";

export const presets: readonly Preset[] = [
  { id: "spark", name: "Spark", title: "Бюджетный игровой ПК", goal: "1080p", label: "ИГРЫ · 1080P", tone: "cyan", image: "/images/pc-tower.webp",
    description: "Отправная точка для Full HD, киберспорта и повседневных задач.",
    selection: { cpu: "ryzen-5600", gpu: "rx-6600-pulse", board: "b550m-pro-vdh", ram: "fury-beast-16", storage: "sn770-1tb", psu: "msi-a550bn", case: "pop-mini-air", cooler: "ak400" } },
  { id: "pulse", name: "Pulse", title: "Сбалансированный игровой ПК", goal: "1440p", label: "ИГРЫ · 1440P", tone: "blue", image: "/images/pc-compact.webp",
    description: "Игровая система для 1440p с платформой AM5 и 32 ГБ памяти.",
    selection: { cpu: "ryzen-7600", gpu: "rx-7800-xt-pulse", board: "b650m-ds3h", ram: "fury-beast-32", storage: "sn770-1tb", psu: "rm750e", case: "4000d-airflow", cooler: "ak400" } },
  { id: "studio", name: "Studio", title: "Рабочая станция", goal: "work", label: "РАБОТА · 3D И ВИДЕО", tone: "purple", image: "/images/pc-interior.webp",
    description: "12 ядер, 64 ГБ памяти и быстрый SSD для монтажа и 3D-проектов.",
    selection: { cpu: "ryzen-7900", gpu: "rtx-4070-super-aero", board: "b650-tomahawk", ram: "trident-z5-64", storage: "990-pro-2tb", psu: "rm750e", case: "h5-flow-2022", cooler: "ak620" } },
  { id: "apex", name: "Apex", title: "Премиальный игровой ПК", goal: "4k", label: "ИГРЫ · 4K", tone: "amber", image: "/images/pc-hero.webp",
    description: "Игровая конфигурация с RTX 4080 SUPER и процессором с 3D V-Cache.",
    selection: { cpu: "ryzen-7800x3d", gpu: "rtx-4080-super-tuf", board: "b650-tomahawk", ram: "fury-beast-32", storage: "990-pro-2tb", psu: "rm850e", case: "4000d-airflow", cooler: "ak620" } },
];
