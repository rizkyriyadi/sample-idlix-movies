export interface Movie {
  id: string;
  title: string;
  description: string;
  genre: string[];
  duration: string;
  year: number;
  rating: number;
  poster: string;
  backdrop: string;
  trailer?: string;
  type: 'movie' | 'series';
  category: string;
  isFeatured?: boolean;
}

export const movieCategories = [
  'Film Trending',
  'Drama Indonesia',
  'Film Aksi',
  'Komedi Indonesia',
  'Film Horror',
  'Serial Indonesia',
  'Film Romantis',
  'Dokumenter',
];

export const movies: Movie[] = [
  // Featured Movie
  {
    id: 'pengabdi-setan-2',
    title: 'Pengabdi Setan 2: Communion',
    description: 'Setelah melarikan diri dari teror iblis di rumah lama mereka, keluarga Rini pindah ke apartemen yang lebih aman. Namun, teror yang lebih mengerikan justru menanti mereka di tempat yang baru.',
    genre: ['Horror', 'Thriller'],
    duration: '119 menit',
    year: 2022,
    rating: 8.5,
    poster: 'https://images.unsplash.com/photo-1520637836862-4d197d17c89a?w=400&h=600&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1489599511076-a1e2ccac9c60?w=1920&h=1080&fit=crop',
    type: 'movie',
    category: 'Film Horror',
    isFeatured: true,
  },
  
  // Trending Movies
  {
    id: 'dilan-1990',
    title: 'Dilan 1990',
    description: 'Kisah cinta masa SMA antara Dilan dan Milea di Bandung tahun 1990. Dilan yang unik dan romantis berhasil memikat hati Milea yang baru pindah dari Jakarta.',
    genre: ['Romance', 'Drama'],
    duration: '110 menit',
    year: 2018,
    rating: 8.7,
    poster: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=600&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1511765224389-37f0e77cf0eb?w=1920&h=1080&fit=crop',
    type: 'movie',
    category: 'Film Trending',
  },
  {
    id: 'kkg',
    title: 'KKN di Desa Penari',
    description: 'Enam mahasiswa yang menjalani KKN di desa terpencil mengalami teror mistis dari penari tradisional yang memiliki kutukan kuno.',
    genre: ['Horror', 'Mystery'],
    duration: '175 menit',
    year: 2022,
    rating: 8.9,
    poster: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=600&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=1920&h=1080&fit=crop',
    type: 'movie',
    category: 'Film Trending',
  },
  {
    id: 'the-raid',
    title: 'The Raid',
    description: 'Tim SWAT elit terjebak di gedung apartemen yang dikuasai gembong narkoba kejam. Mereka harus bertahan hidup dengan kemampuan bela diri yang luar biasa.',
    genre: ['Action', 'Thriller'],
    duration: '101 menit',
    year: 2011,
    rating: 9.1,
    poster: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=600&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=1920&h=1080&fit=crop',
    type: 'movie',
    category: 'Film Trending',
  },

  // Drama Indonesia
  {
    id: 'laskar-pelangi',
    title: 'Laskar Pelangi',
    description: 'Perjuangan sepuluh anak dari keluarga miskin untuk mendapatkan pendidikan di sekolah Muhammadiyah yang terancam tutup di Belitung.',
    genre: ['Drama', 'Family'],
    duration: '124 menit',
    year: 2008,
    rating: 8.6,
    poster: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=600&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1544531586-fbd0a414d4f5?w=1920&h=1080&fit=crop',
    type: 'movie',
    category: 'Drama Indonesia',
  },
  {
    id: 'habibie-ainun',
    title: 'Habibie & Ainun',
    description: 'Kisah cinta sejati antara B.J. Habibie dan istri tercintanya Hasri Ainun Besari, dari masa muda hingga menjadi Presiden Indonesia.',
    genre: ['Biography', 'Romance'],
    duration: '117 menit',
    year: 2012,
    rating: 8.8,
    poster: 'https://images.unsplash.com/photo-1516627145497-ae4099543427?w=400&h=600&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1511193311914-0346f16efe90?w=1920&h=1080&fit=crop',
    type: 'movie',
    category: 'Drama Indonesia',
  },

  // Action Movies
  {
    id: 'the-raid-2',
    title: 'The Raid 2: Berandal',
    description: 'Rama menyelusup ke dalam sindikat kejahatan Jakarta untuk mengungkap korupsi di jajaran kepolisian.',
    genre: ['Action', 'Crime'],
    duration: '150 menit',
    year: 2014,
    rating: 9.2,
    poster: 'https://images.unsplash.com/photo-1594736797933-d0651ba52268?w=400&h=600&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1509564324417-c7c6b4aa7b63?w=1920&h=1080&fit=crop',
    type: 'movie',
    category: 'Film Aksi',
  },
  {
    id: 'gundala',
    title: 'Gundala',
    description: 'Sancaka hidup di jalanan sejak kecil. Setelah mendapat kekuatan super dari petir, ia harus menghadapi Pengkor yang menguasai kota.',
    genre: ['Action', 'Superhero'],
    duration: '123 menit',
    year: 2019,
    rating: 7.8,
    poster: 'https://images.unsplash.com/photo-1635863138275-d9864d39f8f1?w=400&h=600&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=1920&h=1080&fit=crop',
    type: 'movie',
    category: 'Film Aksi',
  },

  // Comedy
  {
    id: 'warkop-dki-reborn',
    title: 'Warkop DKI Reborn: Jangkrik Boss!',
    description: 'Tiga sahabat yang bekerja sebagai office boy bermimpi menjadi detektif. Mereka terlibat dalam kasus penyelundupan yang membahayakan nyawa.',
    genre: ['Comedy', 'Action'],
    duration: '100 menit',
    year: 2016,
    rating: 7.5,
    poster: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=600&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=1920&h=1080&fit=crop',
    type: 'movie',
    category: 'Komedi Indonesia',
  },
  {
    id: 'cek-toko-sebelah',
    title: 'Cek Toko Sebelah',
    description: 'Yohan harus mengelola toko kelontong ayahnya setelah lulus kuliah. Konflik generasi dan cinta membuatnya belajar arti keluarga.',
    genre: ['Comedy', 'Family'],
    duration: '104 menit',
    year: 2016,
    rating: 8.0,
    poster: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=600&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920&h=1080&fit=crop',
    type: 'movie',
    category: 'Komedi Indonesia',
  },

  // Horror
  {
    id: 'danur',
    title: 'Danur: I Can See Ghosts',
    description: 'Risa yang memiliki kemampuan melihat hantu berteman dengan tiga hantu anak-anak. Namun, persahabatan mereka mengundang bahaya.',
    genre: ['Horror', 'Drama'],
    duration: '74 menit',
    year: 2017,
    rating: 7.8,
    poster: 'https://images.unsplash.com/photo-1520637836862-4d197d17c89a?w=400&h=600&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1487004121828-9fa15a215a7d?w=1920&h=1080&fit=crop',
    type: 'movie',
    category: 'Film Horror',
  },
  {
    id: 'sesat',
    title: 'Sesat',
    description: 'Sekelompok mahasiswa tersesat di hutan dan mengalami teror supernatural yang menguji keimanan dan kewarasan mereka.',
    genre: ['Horror', 'Thriller'],
    duration: '93 menit',
    year: 2023,
    rating: 7.6,
    poster: 'https://images.unsplash.com/photo-1529891845307-c7d5d183d12d?w=400&h=600&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1516541196182-6bdb0516ed27?w=1920&h=1080&fit=crop',
    type: 'movie',
    category: 'Film Horror',
  },

  // Series
  {
    id: 'jagat-sinema-bumilangit',
    title: 'Jagat Sinema Bumilangit',
    description: 'Serial superhero Indonesia yang menampilkan karakter-karakter legendaris komik Bumilangit dalam petualangan epik melawan kejahatan.',
    genre: ['Action', 'Superhero'],
    duration: '8 Episode',
    year: 2023,
    rating: 8.2,
    poster: 'https://images.unsplash.com/photo-1608889825205-eebdb9fc5806?w=400&h=600&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1618944847828-82e943c3bdb7?w=1920&h=1080&fit=crop',
    type: 'series',
    category: 'Serial Indonesia',
  },
  {
    id: 'layangan-putus',
    title: 'Layangan Putus',
    description: 'Drama keluarga yang mengisahkan konflik rumah tangga antara Aris dan Kinan ketika suami mulai berselingkuh.',
    genre: ['Drama', 'Romance'],
    duration: '20 Episode',
    year: 2022,
    rating: 9.0,
    poster: 'https://images.unsplash.com/photo-1516627145497-ae4099543427?w=400&h=600&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=1920&h=1080&fit=crop',
    type: 'series',
    category: 'Serial Indonesia',
  },

  // Romance
  {
    id: 'aadc',
    title: 'Ada Apa dengan Cinta?',
    description: 'Kisah cinta remaja antara Cinta dan Rangga yang penuh dengan drama persahabatan dan percintaan di masa SMA.',
    genre: ['Romance', 'Drama'],
    duration: '112 menit',
    year: 2002,
    rating: 8.4,
    poster: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=600&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1516627145497-ae4099543427?w=1920&h=1080&fit=crop',
    type: 'movie',
    category: 'Film Romantis',
  },
  {
    id: 'milea',
    title: 'Milea: Suara dari Dilan',
    description: 'Kelanjutan dari kisah Dilan dan Milea yang kini bercerita dari sudut pandang Milea tentang hubungan mereka yang rumit.',
    genre: ['Romance', 'Drama'],
    duration: '100 menit',
    year: 2020,
    rating: 8.1,
    poster: 'https://images.unsplash.com/photo-1511765224389-37f0e77cf0eb?w=400&h=600&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1920&h=1080&fit=crop',
    type: 'movie',
    category: 'Film Romantis',
  },
];

export const getMoviesByCategory = (category: string) => {
  return movies.filter(movie => movie.category === category);
};

export const getFeaturedMovie = () => {
  return movies.find(movie => movie.isFeatured) || movies[0];
};

export const getMovieById = (id: string) => {
  return movies.find(movie => movie.id === id);
};