
import { BlogPost } from './types';

export const STUDIO_INFO = {
  name: "S2P STUDIO",
  tagline: "Building • Custom GUI • Scripting",
  shortDesc: "Kami adalah tim pengembang Roblox profesional yang berdedikasi untuk menciptakan pengalaman digital yang imersif dan berkualitas tinggi.",
  longDesc: "Dengan ribuan jam di Roblox Studio, kami menghadirkan solusi pengembangan end-to-end. Dari pembangunan map yang mendetail, desain interface yang responsif, hingga sistem scripting yang kompleks dan teroptimasi untuk performa maksimal di semua perangkat.",
  discord: "https://discord.gg/7J6SCYcrQW",
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "p1",
    title: "Cyberpunk District: Optimasi Lighting & Level Design",
    excerpt: "Showcase kota futuristik dengan ribuan sumber cahaya yang tetap berjalan mulus di perangkat mobile.",
    category: "Portofolio",
    date: "12 Mei 2024",
    readTime: "Building",
    author: "Zaviar",
    imageUrl: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&q=80&w=800",
    technicalDetails: {
      overview: "Proyek ini berfokus pada pencapaian visual tingkat tinggi menggunakan Future Lighting sambil menjaga stabilitas FPS di perangkat low-end. Kami mengimplementasikan sistem streaming yang cerdas untuk memuat aset hanya saat diperlukan.",
      challenges: [
        "Optimasi part count di area padat bangunan",
        "Keseimbangan antara visual neon dan performa mobile",
        "Penerapan custom PBR materials untuk tekstur jalanan"
      ],
      performance: "Stabil di 60 FPS (PC High) / 45 FPS (Mobile Mid-Range)",
      complexity: "Extreme"
    }
  },
  {
    id: "p2",
    title: "Katalog Aset: UI/UX Inventory System Modular",
    excerpt: "Sistem inventory dengan custom GUI yang responsif dan animasi yang halus untuk pengalaman pemain yang modern.",
    category: "Aset",
    date: "28 April 2024",
    readTime: "Custom GUI",
    author: "Flux",
    imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
    technicalDetails: {
      overview: "Sistem UI modular yang dirancang untuk kemudahan integrasi. Mendukung berbagai resolusi layar (Mobile, Tablet, PC) dengan sistem penyesuaian otomatis.",
      challenges: [
        "Animasi tweening yang halus tanpa lag",
        "Manajemen state data untuk ribuan item unik",
        "Sistem drag-and-drop yang responsif di layar sentuh"
      ],
      performance: "Memory footprint rendah (< 15MB)",
      complexity: "High"
    }
  },
  {
    id: "p3",
    title: "Backend Engine: Sistem Combat & Data Store",
    excerpt: "Arsitektur scripting yang kuat untuk sistem pertarungan real-time dengan latensi rendah dan keamanan data tingkat tinggi.",
    category: "Portofolio",
    date: "15 April 2024",
    readTime: "Scripting",
    author: "Raze",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
    technicalDetails: {
      overview: "Framework combat berbasis module script yang memungkinkan pembuatan skill baru dengan sangat cepat. Dilengkapi dengan sistem validasi server untuk mencegah eksploit.",
      challenges: [
        "Sinkronisasi hitbox client-server yang presisi",
        "Penanganan data pemain skala besar menggunakan ProfileService",
        "Optimasi remote event untuk mengurangi network latency"
      ],
      performance: "Network latency < 50ms dalam simulasi 50 pemain",
      complexity: "Extreme"
    }
  },
  {
    id: "p4",
    title: "Industrial Map: Physics & Interaktivitas",
    excerpt: "Penerapan material industri realistis dengan objek lingkungan yang dapat berinteraksi sepenuhnya melalui script.",
    category: "Portofolio",
    date: "10 April 2024",
    readTime: "Building",
    author: "Zaviar",
    imageUrl: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&q=80&w=800",
    technicalDetails: {
      overview: "Lingkungan pabrik industri yang interaktif. Setiap tombol dan tuas memiliki fungsi yang terhubung ke sistem kelistrikan map.",
      challenges: [
        "Simulasi fisika pada mesin-mesin pabrik",
        "Pencahayaan atmosferik industrial yang dramatis",
        "Optimasi tekstur untuk menjaga kecepatan loading"
      ],
      performance: "Stable 60 FPS di semua perangkat dengan RAM 4GB+",
      complexity: "Medium"
    }
  }
];
