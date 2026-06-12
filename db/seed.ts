import { randomUUID } from "crypto";
import { db } from "./index";
import { assets, countries } from "./schema";

const GLB = (name: string) =>
  `https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/${name}/glTF-Binary/${name}.glb`;
const WIKI = (file: string) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${file}?width=900`;
const FLAG = (iso: string) => `https://flagcdn.com/w640/${iso.toLowerCase()}.png`;

type SeedAsset = {
  assetType: "3D" | "PHOTO";
  assetUrl: string;
  title: string;
  description: string;
};

type SeedCountry = {
  name: string;
  isoCode: string;
  description: string;
  latitude: number;
  longitude: number;
  assets: SeedAsset[];
};

const data: SeedCountry[] = [
  {
    name: "Indonesia",
    isoCode: "ID",
    description:
      "Indonesia adalah negara kepulauan terbesar di dunia dengan lebih dari 17.000 pulau dan 700+ bahasa daerah. Negara ini dilintasi garis khatulistiwa dan menjadi rumah bagi Komodo, kadal terbesar di dunia. Candi Borobudur di Jawa Tengah merupakan candi Buddha terbesar di dunia.",
    latitude: -2.5,
    longitude: 118.0,
    assets: [
      {
        assetType: "3D",
        assetUrl: GLB("Duck"),
        title: "Bebek",
        description:
          "Bebek adalah ikon kuliner Nusantara — dari bebek goreng Surabaya hingga bebek betutu khas Bali. Putar model 3D ini 360 derajat!",
      },
      {
        assetType: "PHOTO",
        assetUrl: WIKI("Borobudur-Nothwest-view.jpg"),
        title: "Candi Borobudur",
        description:
          "Candi Buddha terbesar di dunia, dibangun pada abad ke-9 dan tersusun dari sekitar 2 juta balok batu vulkanik.",
      },
      {
        assetType: "PHOTO",
        assetUrl: FLAG("id"),
        title: "Bendera Merah Putih",
        description:
          "Sang Saka Merah Putih: merah melambangkan keberanian, putih melambangkan kesucian.",
      },
    ],
  },
  {
    name: "Jepang",
    isoCode: "JP",
    description:
      "Jepang dijuluki Negeri Matahari Terbit dan terdiri dari 6.800+ pulau. Negara ini memadukan tradisi kuno seperti upacara minum teh dengan teknologi tercanggih dunia. Gunung Fuji, puncak tertingginya (3.776 m), dianggap gunung suci.",
    latitude: 36.2,
    longitude: 138.25,
    assets: [
      {
        assetType: "3D",
        assetUrl: GLB("Lantern"),
        title: "Lentera (Chōchin)",
        description:
          "Lentera tradisional Jepang menerangi kuil dan festival selama berabad-abad. Putar model 3D ini untuk melihat detailnya.",
      },
      {
        assetType: "PHOTO",
        assetUrl: WIKI("Itsukushima_torii_angle.jpg"),
        title: "Gerbang Torii Itsukushima",
        description:
          'Gerbang "terapung" ikonik di Miyajima yang tampak mengambang saat air laut pasang — Situs Warisan Dunia UNESCO.',
      },
      {
        assetType: "PHOTO",
        assetUrl: FLAG("jp"),
        title: "Bendera Hinomaru",
        description: "Lingkaran merah melambangkan matahari terbit.",
      },
    ],
  },
  {
    name: "Prancis",
    isoCode: "FR",
    description:
      "Prancis adalah negara yang paling banyak dikunjungi wisatawan di dunia (90+ juta per tahun). Negeri ini melahirkan gaya kuliner haute cuisine, 1.200+ jenis keju, dan Menara Eiffel yang awalnya dianggap jelek oleh warga Paris saat dibangun tahun 1889.",
    latitude: 46.2,
    longitude: 2.2,
    assets: [
      {
        assetType: "3D",
        assetUrl: GLB("Fox"),
        title: "Rubah (Le Renard)",
        description:
          'Rubah adalah tokoh ikonik dalam sastra Prancis — dari fabel La Fontaine hingga "Le Petit Prince". Model 3D ini bisa diputar bebas.',
      },
      {
        assetType: "PHOTO",
        assetUrl: WIKI("Tour_Eiffel_Wikimedia_Commons.jpg"),
        title: "Menara Eiffel",
        description:
          "Menara besi setinggi 330 meter yang dibangun untuk Pameran Dunia 1889 dan kini menjadi simbol Paris.",
      },
      {
        assetType: "PHOTO",
        assetUrl: FLAG("fr"),
        title: "Bendera Tricolore",
        description: "Biru, putih, merah — lambang Revolusi Prancis 1789.",
      },
    ],
  },
  {
    name: "Italia",
    isoCode: "IT",
    description:
      "Italia memiliki Situs Warisan Dunia UNESCO terbanyak di dunia. Negeri berbentuk sepatu bot ini adalah tempat lahirnya Kekaisaran Romawi, Renaisans, pizza, dan espresso. Air mancur Trevi di Roma menampung sekitar 3.000 euro koin yang dilempar wisatawan setiap hari.",
    latitude: 41.87,
    longitude: 12.57,
    assets: [
      {
        assetType: "PHOTO",
        assetUrl: WIKI("Colosseum_in_Rome,_Italy_-_April_2007.jpg"),
        title: "Colosseum",
        description:
          "Amfiteater Romawi terbesar yang pernah dibangun, mampu menampung 50.000–80.000 penonton gladiator.",
      },
      {
        assetType: "PHOTO",
        assetUrl: FLAG("it"),
        title: "Bendera Italia",
        description: "Il Tricolore: hijau, putih, dan merah.",
      },
    ],
  },
  {
    name: "Mesir",
    isoCode: "EG",
    description:
      "Mesir adalah rumah peradaban tertua dunia yang berusia 5.000+ tahun. Piramida Agung Giza adalah satu-satunya dari Tujuh Keajaiban Dunia Kuno yang masih berdiri. Sungai Nil yang melintasinya adalah salah satu sungai terpanjang di dunia.",
    latitude: 26.82,
    longitude: 30.8,
    assets: [
      {
        assetType: "PHOTO",
        assetUrl: WIKI("Kheops-Pyramid.jpg"),
        title: "Piramida Giza",
        description:
          "Piramida Khufu dibangun dari sekitar 2,3 juta balok batu dan menjadi bangunan tertinggi dunia selama 3.800 tahun.",
      },
      {
        assetType: "PHOTO",
        assetUrl: FLAG("eg"),
        title: "Bendera Mesir",
        description: "Merah, putih, hitam dengan Elang Saladin di tengah.",
      },
    ],
  },
  {
    name: "India",
    isoCode: "IN",
    description:
      "India adalah negara berpenduduk terbanyak di dunia dengan 1,4+ miliar jiwa dan 22 bahasa resmi. Negeri ini menemukan angka nol, catur, dan yoga. Taj Mahal dibangun oleh Kaisar Shah Jahan sebagai monumen cinta untuk istrinya.",
    latitude: 20.59,
    longitude: 78.96,
    assets: [
      {
        assetType: "PHOTO",
        assetUrl: WIKI("Taj_Mahal,_Agra,_India_edit3.jpg"),
        title: "Taj Mahal",
        description:
          "Mausoleum marmer putih yang dibangun 20.000 pekerja selama 22 tahun — lambang cinta abadi.",
      },
      {
        assetType: "PHOTO",
        assetUrl: FLAG("in"),
        title: "Bendera Tiranga",
        description:
          "Tiga warna dengan roda Ashoka Chakra 24 jari-jari di tengah.",
      },
    ],
  },
  {
    name: "Brasil",
    isoCode: "BR",
    description:
      "Brasil adalah negara terbesar di Amerika Selatan dan menampung sekitar 60% hutan hujan Amazon, paru-paru dunia. Negeri samba ini satu-satunya yang tampil di semua Piala Dunia dan menjuarainya 5 kali. Patung Kristus Penebus menjulang 38 meter di atas Rio de Janeiro.",
    latitude: -14.24,
    longitude: -51.93,
    assets: [
      {
        assetType: "PHOTO",
        assetUrl: WIKI("Cristo_Redentor_-_Rio_de_Janeiro,_Brasil.jpg"),
        title: "Kristus Penebus",
        description:
          "Patung Art Deco setinggi 30 meter (38 m dengan alas) di puncak Gunung Corcovado, salah satu Tujuh Keajaiban Dunia Baru.",
      },
      {
        assetType: "PHOTO",
        assetUrl: FLAG("br"),
        title: "Bendera Brasil",
        description:
          'Bola langit berbintang dengan semboyan "Ordem e Progresso" (Ketertiban dan Kemajuan).',
      },
    ],
  },
  {
    name: "Australia",
    isoCode: "AU",
    description:
      "Australia adalah satu-satunya negara yang sekaligus merupakan benua. Sekitar 80% hewannya tidak ditemukan di tempat lain di dunia, termasuk kanguru dan koala. Great Barrier Reef di lepas pantainya adalah struktur hidup terbesar di Bumi yang terlihat dari luar angkasa.",
    latitude: -25.27,
    longitude: 133.78,
    assets: [
      {
        assetType: "PHOTO",
        assetUrl: WIKI("Sydney_Opera_House_-_Dec_2008.jpg"),
        title: "Sydney Opera House",
        description:
          "Gedung opera berbentuk layar kapal dengan 1 juta+ ubin atap, ikon arsitektur abad ke-20.",
      },
      {
        assetType: "PHOTO",
        assetUrl: FLAG("au"),
        title: "Bendera Australia",
        description:
          "Union Jack dengan konstelasi Salib Selatan (Southern Cross).",
      },
    ],
  },
  {
    name: "Britania Raya",
    isoCode: "GB",
    description:
      "Britania Raya adalah negara kepulauan tempat lahirnya Revolusi Industri, Shakespeare, dan The Beatles. London memiliki sistem kereta bawah tanah tertua di dunia (1863). Big Ben sebenarnya adalah nama loncengnya, bukan menaranya — menaranya bernama Elizabeth Tower.",
    latitude: 55.38,
    longitude: -3.44,
    assets: [
      {
        assetType: "PHOTO",
        assetUrl: WIKI("Clock_Tower_-_Palace_of_Westminster,_London_-_May_2007.jpg"),
        title: "Big Ben",
        description:
          "Menara jam ikonik di Istana Westminster; loncengnya seberat 13,7 ton.",
      },
      {
        assetType: "PHOTO",
        assetUrl: FLAG("gb"),
        title: "Union Jack",
        description:
          "Gabungan salib St. George (Inggris), St. Andrew (Skotlandia), dan St. Patrick (Irlandia).",
      },
    ],
  },
  {
    name: "Amerika Serikat",
    isoCode: "US",
    description:
      "Amerika Serikat membentang 50 negara bagian dari Atlantik hingga Pasifik, dengan ekonomi terbesar di dunia. Negeri ini melahirkan Hollywood, internet, dan pendaratan manusia pertama di Bulan. Patung Liberty adalah hadiah dari Prancis pada tahun 1886.",
    latitude: 39.8,
    longitude: -98.58,
    assets: [
      {
        assetType: "3D",
        assetUrl: GLB("BoomBox"),
        title: "Boombox",
        description:
          "Boombox adalah ikon budaya pop Amerika era 80-an, lahir bersama hip-hop di jalanan New York. Putar model 3D ini 360 derajat!",
      },
      {
        assetType: "PHOTO",
        assetUrl: WIKI("Statue_of_Liberty_7.jpg"),
        title: "Patung Liberty",
        description:
          "Patung tembaga setinggi 93 meter di Pulau Liberty, simbol kebebasan dan harapan bagi imigran.",
      },
      {
        assetType: "PHOTO",
        assetUrl: FLAG("us"),
        title: "Stars and Stripes",
        description: "50 bintang untuk 50 negara bagian, 13 garis untuk koloni awal.",
      },
    ],
  },
  {
    name: "Tiongkok",
    isoCode: "CN",
    description:
      "Tiongkok adalah peradaban berkelanjutan tertua di dunia dengan sejarah tertulis 3.500+ tahun. Negeri ini menemukan kertas, kompas, bubuk mesiu, dan percetakan. Tembok Besar membentang lebih dari 21.000 km — struktur buatan manusia terpanjang di Bumi.",
    latitude: 35.86,
    longitude: 104.2,
    assets: [
      {
        assetType: "PHOTO",
        assetUrl: WIKI("The_Great_Wall_of_China_at_Jinshanling-edit.jpg"),
        title: "Tembok Besar Tiongkok",
        description:
          "Dibangun selama 2.000+ tahun oleh berbagai dinasti untuk melindungi perbatasan utara.",
      },
      {
        assetType: "PHOTO",
        assetUrl: FLAG("cn"),
        title: "Bendera Tiongkok",
        description: "Lima bintang emas di atas dasar merah.",
      },
    ],
  },
  {
    name: "Jerman",
    isoCode: "DE",
    description:
      "Jerman adalah ekonomi terbesar di Eropa dan tanah kelahiran mobil, aspirin, dan mesin cetak Gutenberg. Negeri ini memiliki 1.500+ jenis sosis dan 5.000+ merek bir. Tembok Berlin yang membelah negara selama 28 tahun runtuh pada 1989.",
    latitude: 51.17,
    longitude: 10.45,
    assets: [
      {
        assetType: "PHOTO",
        assetUrl: WIKI("Brandenburger_Tor_abends.jpg"),
        title: "Gerbang Brandenburg",
        description:
          "Gerbang neoklasik abad ke-18 yang menjadi saksi terbelah dan bersatunya kembali Jerman.",
      },
      {
        assetType: "PHOTO",
        assetUrl: FLAG("de"),
        title: "Bendera Jerman",
        description: "Hitam, merah, emas — warna persatuan dan kebebasan.",
      },
    ],
  },
  {
    name: "Meksiko",
    isoCode: "MX",
    description:
      "Meksiko adalah tanah kelahiran peradaban Maya dan Aztek, serta tempat asal cokelat, jagung, dan alpukat yang kini dinikmati seluruh dunia. Mexico City dibangun di atas reruntuhan ibu kota Aztek, Tenochtitlan, dan perlahan tenggelam beberapa sentimeter setiap tahun.",
    latitude: 23.63,
    longitude: -102.55,
    assets: [
      {
        assetType: "3D",
        assetUrl: GLB("Avocado"),
        title: "Alpukat (Aguacate)",
        description:
          "Alpukat pertama kali dibudidayakan di Meksiko sekitar 10.000 tahun lalu. Meksiko tetap produsen alpukat terbesar dunia. Putar model 3D-nya!",
      },
      {
        assetType: "PHOTO",
        assetUrl: WIKI("Chichen_Itza_3.jpg"),
        title: "Chichén Itzá",
        description:
          "Piramida El Castillo peninggalan Maya; saat ekuinoks, bayangan ular tampak merayap di tangganya.",
      },
      {
        assetType: "PHOTO",
        assetUrl: FLAG("mx"),
        title: "Bendera Meksiko",
        description:
          "Elang memangsa ular di atas kaktus — legenda pendirian Tenochtitlan.",
      },
    ],
  },
  {
    name: "Korea Selatan",
    isoCode: "KR",
    description:
      "Korea Selatan bertransformasi dari negara agraris menjadi raksasa teknologi dunia dalam 50 tahun — fenomena yang disebut Keajaiban Sungai Han. Negeri ginseng ini mengekspor budaya K-Pop dan K-Drama ke seluruh dunia, dan memiliki internet tercepat di dunia.",
    latitude: 35.91,
    longitude: 127.77,
    assets: [
      {
        assetType: "PHOTO",
        assetUrl: WIKI("Gyeongbokgung-GeunJeongJeon.jpg"),
        title: "Istana Gyeongbokgung",
        description:
          "Istana utama Dinasti Joseon yang dibangun tahun 1395 di jantung Seoul.",
      },
      {
        assetType: "PHOTO",
        assetUrl: FLAG("kr"),
        title: "Bendera Taegukgi",
        description:
          "Lingkaran taeguk (yin-yang) dikelilingi empat trigram, lambang keseimbangan alam.",
      },
    ],
  },
];

async function seed() {
  db.delete(assets).run();
  db.delete(countries).run();

  for (const c of data) {
    const countryId = randomUUID();
    db.insert(countries)
      .values({
        id: countryId,
        name: c.name,
        isoCode: c.isoCode,
        description: c.description,
        latitude: c.latitude,
        longitude: c.longitude,
      })
      .run();

    for (const a of c.assets) {
      db.insert(assets)
        .values({
          id: randomUUID(),
          countryId,
          assetType: a.assetType,
          assetUrl: a.assetUrl,
          title: a.title,
          description: a.description,
        })
        .run();
    }
  }

  console.log(
    `Seeded ${data.length} countries, ${data.reduce((n, c) => n + c.assets.length, 0)} assets.`
  );
}

seed();
