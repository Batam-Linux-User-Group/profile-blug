import { intiLogo, ProgramingLogo, SiberLogo, MedinfoLogo, hrdLogo } from "../assets/Pengurus/ModalPengurus";
import { tomingse, bastian, terra, tara, nadya, atina } from "../assets/Pengurus/ModalPengurus/inti2026";
import { agustina, devika, zakwan, haqi, fawwaz } from "../assets/Pengurus/ModalPengurus/programing2026";
import { afifnew, fajri, maul, billie, arif } from "../assets/Pengurus/ModalPengurus/siber2026";
import { ibni, alyana, daffa, aysel, dika, kemas, nadi, naufal, winda } from "../assets/Pengurus/ModalPengurus/medinfo2026";
import { bram, lulu, swandi, fajar, firgi, eko } from "../assets/Pengurus/ModalPengurus/HRD2026";
import background from "../assets/Pengurus/ModalPengurus/background.png";

export const pengurusDetail = {
    inti: {
      logoDivisi: intiLogo,
      deskripsi: "Divisi yang bertanggung jawab dalam menjaga organisasi tetap berjalan, mengurus administrasi dan kearsipan, serta menjaga permasalahan internal & eksternal.",
      anggota: [
        { nama: "Tomingse Lingga", jabatan: "Ketua Umum", foto: tomingse, background: background, photoSize: "100%" },
        { nama: "Bastian H Limbong", jabatan: "Wakil Ketua Umum", foto: bastian, background: background, photoSize: "100%" },
        { nama: "Terra", jabatan: "Sekretaris 1", foto: terra, background: background, photoSize: "120%" },
        { nama: "Tara", jabatan: "Sekretaris 2", foto: tara, background: background, photoSize: "90%" },
        { nama: "Nadya", jabatan: "Bendahara 1", foto: nadya, background: background, photoSize: "90%" },
        { nama: "Atina", jabatan: "Bendahara 2", foto: atina, background: background, photoSize: "90%" },
      ],
      bullet: [
        "Administrasi & Kearsipan",
        "Rapat Koordinasi",
        "Manajemen Organisasi"
      ],
      bulletDesc: [
        "Mengurus dokumen, surat, arsip organisasi, serta hal administrasi lainnya.",
        "Koordinasi rutin untuk memastikan divisi berjalan selaras.",
        "Mengatur jalannya organisasi agar tetap tertib dan terarah."
      ]
    },
    programming: {
      logoDivisi: ProgramingLogo,
      deskripsi: "Divisi yang berfokus pada pengembangan kemampuan pemrograman bagi anggota BLUG maupun masyarakat umum. Programming menjadi wadah belajar, berbagi ilmu, dan mengembangkan project bersama di bidang software.",
      anggota: [
        {
  nama: "Agustina",
  jabatan: "Kepala Divisi",
  foto: agustina,
  background: background,
  photoSize: "80%",
  photoPosition: "center bottom",
},
        { nama: "Zakwan", jabatan: "Wakil Kepala Divisi", foto: zakwan, background: background, photoSize: "70%"},
        { nama: "Devika", jabatan: "Anggota", foto: devika, background: background, photoSize: "75%"  },
        { nama: "Haqi", jabatan: "Anggota", foto: haqi, background: background, photoSize: "80%" },
        { nama: "Fawwaz", jabatan: "Anggota", foto: fawwaz, background: background, photoSize: "85%" },
      ],
      bullet: [
        "BLUGCamp Programming",
        "BnB Programming",
        "Workshop Programming"
      ],
      bulletDesc: [
        "Pelatihan programming untuk anggota.",
        "Belajar dan Berbagi bersama Programming.",
        "Webinar Programming dengan pemateri kece."
      ]
    },
    siber: {
      logoDivisi: SiberLogo,
      deskripsi: "Divisi yang bergerak di bidang keamanan siber dan jaringan komputer. Fokusnya adalah memperluas wawasan, melatih keterampilan, dan membangun kesadaran tentang pentingnya keamanan digital.",
      anggota: [
        { nama: "Billie", jabatan: "Kepala Divisi", foto: billie, background: background, photoSize: "80%" },
        { nama: "Maulana", jabatan: "Wakil Kepala Divisi", foto: maul, background: background, photoSize: "90%" },
        { nama: "fajri", jabatan: "Anggota", foto: fajri, background: background, photoSize: "90%" },
        { nama: "arif", jabatan: "Anggota", foto: arif, background: background, photoSize: "90%" },
        { nama: "afif", jabatan: "Anggota", foto: afifnew, background: background, photoSize: "90%" },
      ],
      bullet: [
        "BLUGCamp Siber",
        "BnB Siber",
        "Workshop Siber"
      ],
      bulletDesc: [
        "Pelatihan keamanan siber untuk anggota.",
        "Belajar dan Berbagi bersama Siber.",
        "Webinar Siber dengan pemateri kece."
      ]
    },

    medinfo: {
      logoDivisi: MedinfoLogo,
      deskripsi: "Divisi yang mengelola media informasi BLUG, termasuk sosial media, konten publikasi, dan dokumentasi kegiatan. Medinfo menjadi wajah organisasi dalam menyampaikan informasi kepada publik.",
      anggota: [
        { nama: "Ibni", jabatan: "Kepala Divisi", foto: ibni, background: background, photoSize: "90%" },
        { nama: "Adhyca", jabatan: "Wakil Kepala Divisi", foto: dika, background: background, photoSize: "80%" },
        { nama: "Alyana", jabatan: "Anggota", foto: alyana, background: background, photoSize: "90%" },
        { nama: "Winda", jabatan: "Anggota", foto: winda, background: background, photoSize: "90%" },
        { nama: "Daffa", jabatan: "Anggota", foto: daffa, background: background, photoSize: "90%" },
        { nama: "Nadi", jabatan: "Anggota", foto: nadi, background: background, photoSize: "90%" },
        { nama: "Kemas", jabatan: "Anggota", foto: kemas, background: background, photoSize: "90%" },
        { nama: "Aysel", jabatan: "Anggota", foto: aysel, background: background, photoSize: "90%" },
        { nama: "Naufal", jabatan: "Anggota", foto: naufal, background: background, photoSize: "90%" },
      ],
      bullet: [
        "Konten Sosial Media",
        "Dokumentasi Program Kerja",
        "Desain UI/UX"
      ],
      bulletDesc: [
        "Membuat konten untuk sosial media BLUG.",
        "Melakukan dokumentasi dalam program kerja BLUG.",
        "Mendesain UI/UX dari website BLUG."
      ]
    },
    HRD: {
      logoDivisi: hrdLogo,
      deskripsi: "Divisi yang menjaga hubungan antar-anggota sekaligus membangun relasi dengan pihak luar. HRD juga memastikan kerja sama dan suasana internal tetap solid, nyaman, dan harmonis.",
      anggota:[
        { nama: "Bramantia", jabatan: "Kepala Divisi", foto: bram, background: background, photoSize: "90%" },
        { nama: "Rizki Eko", jabatan: "Wakil Kepala Divisi", foto: eko, background: background, photoSize: "90%" },
        { nama: "Swandi", jabatan: "Anggota", foto: swandi, background: background, photoSize: "90%" },
        { nama: "Lulu", jabatan: "Anggota", foto: lulu, background: background, photoSize: "90%" },
        { nama: "Fajar", jabatan: "Anggota", foto: fajar, background: background, photoSize: "90%" },
        { nama: "Firgi", jabatan: "Anggota", foto: firgi, background: background, photoSize: "90%" },
      ],
      bullet: [
        "Termin Evaluation",
        "BLUG Birthday",
        "Kegiatan Pengaderan"
      ],
      bulletDesc: [
        "Melakukan evaluasi tiap termin.",
        "Mengatur perayaan ulang tahun BLUG.",
        "Mengorganisir kegiatan pengaderan bagi anggota baru."
      ]
    }
  };