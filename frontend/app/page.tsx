
// import ArticlesPage from './article/page'
// import Footer from './components/Footer'
// import Header from './components/Header'

// const page = () => {
//   return (
//     <> <Header />
//     <ArticlesPage />
//     <Footer />
//     </>
//   )
// }

// export default page




"use client";

import ArticlesPage from "./article/page";
import Footer from "./components/Footer";
import Header from "./components/Header";

export default function Page() {
  return (
    <div className="min-h-screen flex flex-col">

      {/* HEADER */}
      <Header />

      {/* MAIN */}
      <main className="flex-1">

        {/* HERO */}
        <section className="max-w-5xl mx-auto px-4 pt-16 pb-10 text-center">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
            Share your ideas with the world
          </h1>

          <p className="mt-4 text-pink-700 max-w-xl mx-auto">
            Write articles, explore knowledge, and build your personal brand.
          </p>
        </section>

        {/* CONTENT */}
        <section className="max-w-6xl mx-auto px-4 pb-16">

          {/* Section Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-pink-700 ">
              Latest Articles
            </h2>
          </div>

          {/* ARTICLES GRID */}
          <div className=" rounded-xl p-4 md:p-6 shadow-sm border">
            <ArticlesPage />
          </div>

        </section>
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}