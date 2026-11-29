export interface Property {
  id: string;
  title: string;
  status: 'Satılık' | 'Kiralık';
  category: 'Konut' | 'İş Yeri' | 'Arsa';
  price: number;
  city: string;
  district: string;
  neighborhood: string;
  ada?: string;
  parsel?: string;
  area_m2: number;
  rooms?: string;
  floor?: string;
  heating?: string;
  energy_class?: 'A' | 'B' | 'C' | 'D' | 'E' | 'Belirtilmemiş';
  description: string;
  image: string;
  featured?: boolean;
}

export const COMPANY_INFO = {
  name: "Altan Gayrimenkul",
  licenseNumber: "3500000", // Taşınmaz Ticareti Yetki Belgesi Numarası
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
    price: 18500000,
    city: "İzmir",
    district: "Urla",
    neighborhood: "İskele Mah.",
    ada: "412",
    parsel: "8",
    area_m2: 240,
    rooms: "4+1",
    floor: "2 Katlı Villa",
    heating: "Yerden Isıtma (Isı Pompası)",
    energy_class: "B",
    description: "Urla İskele merkezde, 450 m² arsa paylı, özel yapım taş mimari, müstakil yüzme havuzlu ve akıllı ev sistemine sahip lüks villa.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "ALT-102",
    title: "Urla Çamlıçay'da Site İçi Geniş Peyzajlı Lüks Daire",
    status: "Satılık",
    category: "Konut",
    price: 7850000,
    city: "İzmir",
    district: "Urla",
    neighborhood: "Çamlıçay Mah.",
    ada: "185",
    parsel: "14",
    area_m2: 135,
    rooms: "3+1",
    floor: "2. Kat",
    heating: "Doğalgaz Kombi",
    energy_class: "A",
    description: "7/24 güvenlikli butik sitede, ebeveyn banyolu, giyinme odalı, geniş teras balkonlu sıfır daire.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "ALT-103",
    title: "Kekliktepe Mevkiinde %20 İmarlı Müstakil Parsel Arsa",
    status: "Satılık",
    category: "Arsa",
    price: 12500000,
    city: "İzmir",
    district: "Urla",
    neighborhood: "Kekliktepe Mah.",
    ada: "320",
    parsel: "4",
    area_m2: 850,
    description: "Doğa ve deniz manzaralı, elektrik-su altyapısı hazır, villa yapımına uygun elit bölgede köşe parsel.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "ALT-104",
    title: "Urla Sanat Sokağı Civarında Prestijli Kiralık Ticari İş Yeri",
    status: "Kiralık",
    category: "İş Yeri",
    price: 45000,
    city: "İzmir",
    district: "Urla",
    neighborhood: "Hacı İsa Mah.",
    ada: "104",
    parsel: "22",
    area_m2: 120,
    floor: "Zemin Kat",
    heating: "VRF Klima Sistemi",
    energy_class: "C",
    description: "Yaya trafiğinin yoğun olduğu lokasyonda, kafe, butik veya ofis kullanımına uygun yüksek tavanlı kiralık iş yeri.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
    featured: true
  }
];
