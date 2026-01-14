import React from "react";
import Header from "./component/header";
import Items from "./component/items";
import Footer from "./component/footer";

export default function Home() {
  return (
    <>
      <Header />

      <div className="container mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <section className="mb-8">
          <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
            Welcome
          </h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Discover our premium collection
          </p>

          <div>
            <Items />
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold tracking-tight text-gray-900 dark:text-white">
            Featured Products
          </h2>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Handpicked just for you
          </p>

          <div>
            <Items />
          </div>
        </section>



      </div>
      <Footer />
    </>
  );
}
