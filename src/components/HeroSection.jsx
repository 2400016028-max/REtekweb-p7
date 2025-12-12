export default function HeroSection() {
    return (
      <section className="pt-28 pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
  
          {/* Teks Utama */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
            RUANG EKSPRESI:
            <br />
            Wadah kreatif & Kompetitif Mahasiswa
          </h1>
  
          {/* Sub text */}
          <p className="text-gray-600 mt-4 max-w-2xl">
            Platform bagi mahasiswa untuk mengembangkan minat bakat melalui program terstruktur dan kegiatan kolaboratif.
          </p>
  
          {/* Tombol */}
          <div className="mt-6 flex gap-4">
            <a
              href="#program"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Lihat Program
            </a>
  
            <a
              href="#contact"
              className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition"
            >
              Hubungi Kami
            </a>
          </div>
  
        </div>
      </section>
    );
  }
  