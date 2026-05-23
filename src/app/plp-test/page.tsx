export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#f8f5f0] text-[#222]">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center px-6 py-24 text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-[4px] text-orange-500">
          Welcome to Demo Store
        </p>

        <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
          Premium Sweets & Gift Hampers for Every Celebration
        </h1>

        <p className="mt-6 max-w-2xl text-base text-gray-600 md:text-lg">
          Discover handcrafted sweets, festive hampers, dry fruits, and premium
          gifting collections designed to make every occasion special.
        </p>

        <div className="mt-8 flex gap-4">
          <button className="rounded-full bg-orange-600 px-8 py-3 text-white transition hover:bg-orange-700">
            Shop Now
          </button>

          <button className="rounded-full border border-black px-8 py-3 transition hover:bg-black hover:text-white">
            Explore
          </button>
        </div>
      </section>

      {/* Featured Products */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-center justify-between">
            <h2 className="text-3xl font-bold">Featured Products</h2>

            <button className="text-sm font-medium underline">
              View All
            </button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="aspect-[4/5] bg-gray-200">
                  <img
                    src={`https://picsum.photos/500/600?random=${item}`}
                    alt="product"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-semibold">
                    Luxury Gift Hamper
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Premium dry fruits & sweets collection.
                  </p>

                  <div className="mt-4 flex items-center justify-between">
                    <p className="text-lg font-bold">₹2,499</p>

                    <button className="rounded-full bg-black px-4 py-2 text-sm text-white">
                      Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Banner */}
      <section className="px-6 py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 rounded-[40px] bg-orange-100 px-10 py-16 md:flex-row">
          <div className="max-w-xl">
            <p className="mb-3 text-sm uppercase tracking-[3px] text-orange-600">
              Festive Collection
            </p>

            <h2 className="text-4xl font-bold leading-tight">
              Make Your Celebrations More Memorable
            </h2>

            <p className="mt-5 text-gray-600">
              Explore beautifully curated festive hampers crafted with premium
              quality ingredients and elegant packaging.
            </p>

            <button className="mt-8 rounded-full bg-orange-600 px-8 py-3 text-white">
              Explore Collection
            </button>
          </div>

          <div className="aspect-square w-full max-w-md overflow-hidden rounded-3xl">
            <img
              src="https://picsum.photos/700/700"
              alt="banner"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      
    </main>
  );
}