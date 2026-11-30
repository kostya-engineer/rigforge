import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "Источники изображений" };

const credits = [
  { title: "Gaming computer.jpg", author: "Poxnar", source: "Gaming_computer.jpg", label: "Общественное достояние", url: "" },
  { title: "2025 Wnętrze komputera PC.jpg", author: "Jacek Halicki", source: "2025_Wn%C4%99trze_komputera_PC.jpg", label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { title: "Graphics Card Upgrading", author: "Keijiro Takahashi", source: "Graphics_Card_Upgrading_-_49259431802.jpg", label: "CC0 1.0", url: "https://creativecommons.org/publicdomain/zero/1.0/" },
  { title: "AMD Ryzen 5 7600", author: "Rainer Knäpper (Smial)", source: "AMD_Ryzen_5_7600_top_IMGP6773_smial_wp.jpg", label: "Free Art License", url: "https://artlibre.org/licence/lal/en/" },
  { title: "Gigabyte B550 UD AC-Y1", author: "Nicolasfoster", source: "Gigabyte_B550_UD_AC-Y1_-_Front.png", label: "CC0 1.0", url: "https://creativecommons.org/publicdomain/zero/1.0/" },
  { title: "Ryzen 7 7800 X3D, unlocked", author: "Thomas Vogt", source: "Ryzen_7_7800_X3D,_unlocked.jpg", label: "CC BY 2.0", url: "https://creativecommons.org/licenses/by/2.0/" },
  { title: "Radeon RX 7900 XTX", author: ".nexauu", source: "Xtx.jpg", label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { title: "SK Hynix DDR5 Tall MRDIMM", author: "4300streetcar", source: "SK_Hynix_DDR5_Tall_MRDIMM.jpg", label: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" },
  { title: "Samsung M.2 NVMe SSD 990 PRO 4TB", author: "Dinkun Chen", source: "SAMSUNG_M.2_NVMe_SSD_990_PRO_4TB.jpg", label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
];

export default function Credits() {
  return (
    <div className="container-shell page-space">
      <PageHeading label="RIGFORGE" title="Источники изображений" description="Фотографии оптимизированы для сайта и могут кадрироваться в карточках. На фото категорий представлены характерные примеры комплектующих." />
      <ul className="panel credits-list">
        {credits.map(({ title, author, source, label, url }) => <li key={source}><div><strong>{title}</strong><p>{author}</p></div>
          <div><a href={`https://commons.wikimedia.org/wiki/File:${source}`}>Оригинал на Wikimedia Commons</a>{url ? <a href={url}>{label}</a> : <span>{label}</span>}</div></li>)}
        <li><div><strong>Иллюстрация для главной страницы</strong><p>Изображение создано для RIGFORGE с помощью ImageGen.</p></div></li>
      </ul>
    </div>
  );
}
