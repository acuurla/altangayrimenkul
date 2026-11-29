export interface Property {
  id: string;
  title: string;
  status: 'Satılık' | 'Kiralık';
  category: 'Konut' | 'İş Yeri' | 'Arsa';
  subCategory?: string;
  price: number;
  city: string;
  district: string;
  neighborhood: string;
  ada?: string;
  parsel?: string;
  area_m2: number;
  area_net_m2?: number;
  rooms?: string;
  building_age?: string;
  floor?: string;
  total_floors?: string;
  heating?: string;
  bathrooms?: number;
  balcony?: boolean;
  furnished?: boolean;
  using_status?: string;
  dues?: number;
  eligible_for_loan?: boolean;
  energy_class?: 'A' | 'B' | 'C' | 'D' | 'E' | 'Belirtilmemiş';
  description: string;
  image: string;
  gallery?: string[];
  features?: string[];
  coordinates?: { lat: number; lng: number };
  created_at?: string;
  featured?: boolean;
}

export const COMPANY_INFO = {
  name: "Altan Gayrimenkul",
  agentName: "Arda Altan",
  licenseNumber: "3500000",
  phone: "+90 555 123 45 67",
  phoneRaw: "+905551234567",
  whatsapp: "905551234567",
  email: "info@altangayrimenkul.com.tr",
  address: "Atatürk Caddesi No: 42/A, Urla / İzmir",
  workingHours: "Pazartesi - Cumartesi: 09:00 - 19:00"
};

export const PROPERTIES: Property[] = [
  {
    id: "ALT-101",
    title: "Urla İskele'de Denize Yürüme Mesafesinde Müstakil Bahçeli Taş Villa",
    status: "Satılık",
    category: "Konut",
    subCategory: "Müstakil Villa",
    price: 18500000,
    city: "İzmir",
    district: "Urla",
    neighborhood: "İskele Mah.",
    ada: "412",
    parsel: "8",
    area_m2: 240,
    area_net_m2: 210,
    rooms: "4+1",
    building_age: "0 (Sıfır Yapı)",
    floor: "Müstakil 2 Kat",
    total_floors: "2",
    heating: "Yerden Isıtma (Isı Pompası)",
    bathrooms: 3,
    balcony: true,
    furnished: false,
    using_status: "Boş",
    dues: 0,
    eligible_for_loan: true,
    energy_class: "B",
    description: "Urla İskele merkezde, 450 m² müstakil arsa payı içerisinde yer alan özel taş mimarili villa. Açık müstakil yüzme havuzu, akıllı ev altyapısı, ebeveyn banyolu geniş yatak odaları ve verandası ile dört mevsim yaşamaya uygundur. Sahile, marinaya ve kafelere sadece 5 dakika yürüme mesafesindedir.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80"
    ],
    features: [
      "Müstakil Havuz",
      "Akıllı Ev Sistemi",
      "Taş Mimari",
      "Ebeveyn Banyosu",
      "Giyinme Odası",
      "Geniş Bahçe & Veranda",
      "Otopark",
      "Güvenlik Kameraları",
      "Denize Yakın"
    ],
    coordinates: { lat: 38.3582, lng: 26.7725 },
    created_at: "29 Kasım 2026",
    featured: true
  },
  {
    id: "ALT-102",
    title: "Urla Çamlıçay'da Site İçi Geniş Peyzajlı Lüks Daire",
    status: "Satılık",
    category: "Konut",
    subCategory: "Daire",
    price: 7850000,
    city: "İzmir",
    district: "Urla",
    neighborhood: "Çamlıçay Mah.",
    ada: "185",
    parsel: "14",
    area_m2: 135,
    area_net_m2: 120,
    rooms: "3+1",
    building_age: "1",
    floor: "2. Kat",
    total_floors: "3",
    heating: "Doğalgaz Kombi",
    bathrooms: 2,
    balcony: true,
    furnished: false,
    using_status: "Boş",
    dues: 750,
    eligible_for_loan: true,
    energy_class: "A",
    description: "Urla Çamlıçay'da 7/24 güvenlikli ve yüzme havuzlu butik sitede ara kat lüks daire. Geniş salon, ankastre mutfak seti, ebeveyn banyosu, ferah teras balkonu ve kapalı otopark mevcuttur.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80"
    ],
    features: [
      "Site İçi",
      "Yüzme Havuzu",
      "Kapalı Otopark",
      "Asansör",
      "Doğalgaz Kombi",
      "Ankastre Mutfak",
      "Görüntülü Diafon"
    ],
    coordinates: { lat: 38.3512, lng: 26.8123 },
    created_at: "28 Kasım 2026",
    featured: true
  },
  {
    id: "ALT-103",
    title: "Kekliktepe Mevkiinde %20 İmarlı Müstakil Parsel Arsa",
    status: "Satılık",
    category: "Arsa",
    subCategory: "Konut İmarlı Arsa",
    price: 12500000,
    city: "İzmir",
    district: "Urla",
    neighborhood: "Kekliktepe Mah.",
    ada: "320",
    parsel: "4",
    area_m2: 850,
    area_net_m2: 850,
    eligible_for_loan: true,
    description: "Urla'nın en prestijli bölgelerinden Kekliktepe'de %20/40 taban oturumlu villa imarlı müstakil tapulu arsa. Yol terkleri yapılmış, elektrik ve su altyapısı mevcuttur. Çam ormanları içinde, kısmi deniz manzaralı elit komşuluk lokasyonu.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80"
    ],
    features: [
      "Müstakil Tapu",
      "%20 Villa İmarlı",
      "Elektrik Altyapısı",
      "Su Hattı Hazır",
      "Köşe Parsel",
      "Doğa ve Kısmi Deniz Manzarası"
    ],
    coordinates: { lat: 38.3321, lng: 26.7904 },
    created_at: "27 Kasım 2026",
    featured: true
  },
  {
    id: "ALT-104",
    title: "Urla Sanat Sokağı Civarında Prestijli Kiralık Ticari İş Yeri",
    status: "Kiralık",
    category: "İş Yeri",
    subCategory: "Dükkan & Mağaza",
    price: 45000,
    city: "İzmir",
    district: "Urla",
    neighborhood: "Hacı İsa Mah.",
    ada: "104",
    parsel: "22",
    area_m2: 120,
    area_net_m2: 105,
    floor: "Zemin Kat",
    total_floors: "2",
    heating: "VRF Klima Sistemi",
    bathrooms: 1,
    eligible_for_loan: false,
    energy_class: "C",
    description: "Urla Sanat Sokağı ve tarihi çarşı aksında, yüksek tavanlı, vitrin cephesi geniş kiralık dükkan. Kafe, butik galeri, mimarlık ofisi veya kurumsal mağaza konseptlerine tam uygundur.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80"
    ],
    features: [
      "Yüksek Tavan",
      "Geniş Vitrin Cephesi",
      "Tarihi Dokuya Uyumlu",
      "Yaya Trafiği Yüksek",
      "VRF Klima",
      "Alarm ve Kamera Tesisatı"
    ],
    coordinates: { lat: 38.3245, lng: 26.7641 },
    created_at: "25 Kasım 2026",
    featured: true
  }
];
