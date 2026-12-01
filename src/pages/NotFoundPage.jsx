import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";

const NotFoundPage = () => {
  return (
    <>
      <Header />
      <main className="flex min-h-[65vh] flex-col items-center justify-center bg-secondary-light px-4 py-16 text-center">
        <p className="mb-2 text-sm font-bold uppercase tracking-widest text-secondary-dark/60">
          Halaman tidak ditemukan
        </p>
        <h1 className="text-6xl font-black text-secondary-dark sm:text-8xl">404</h1>
        <p className="mt-4 max-w-md text-secondary-dark/80">
          Maaf, halaman yang kamu cari tidak tersedia.
        </p>
        <Link
          to="/"
          className="mt-6 rounded-full border-4 border-secondary-dark bg-primary px-6 py-2 font-bold text-secondary-dark"
        >
          Kembali ke Beranda
        </Link>
      </main>
      <Footer />
    </>
  );
};

export default NotFoundPage;
