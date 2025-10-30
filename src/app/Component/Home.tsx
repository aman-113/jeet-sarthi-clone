"use client";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-blue-900 relative overflow-hidden">
      {/* Background Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero-image-web.webp')" }}
      />
      <div className="absolute inset-0 bg-[#287FBF]/70 backdrop-blur-[2px]" />

      {/* Content Section */}
      <section className="relative z-10 container mx-auto px-6 lg:px-16 py-20 flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* Left Content */}
        <div className="lg:w-1/2 text-white space-y-6">
          <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight">
            Secure Your Dream Rank in{" "}
            <span className="text-white">NEET & JEE</span> with{" "}
            <span className="text-green-400 hover:text-white transform duration-500">JEET SARTHI</span>
          </h1>
          <p className="text-lg font-semibold text-gray-100">
            Powered by <span className="font-bold">Shiksha Nation</span>
          </p>
          <hr className="border-gray-300 w-2/5" />
          <p className="text-lg text-gray-100 max-w-md leading-relaxed">
            Personalized One-on-One Mentorship from IITians & Doctors Who’ve
            Already Cracked It
          </p>
        </div>

        {/* Right Form */}
        <div className="lg:w-1/2 w-full flex justify-center">
          <form className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-lg">
            <h2 className="text-3xl font-bold text-center text-blue-900 mb-8">
              Book your FREE First Session
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name *
                </label>
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number *
                </label>
                <div className="flex items-center">
                  <span className="px-3 py-2 border border-r-0 rounded-l-md bg-gray-100 text-gray-600 text-sm">
                    +91
                  </span>
                  <input
                    type="tel"
                    placeholder="Phone"
                    className="w-full border rounded-r-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  className="text-xs text-red-600 mt-1 hover:underline"
                >
                  Send OTP
                </button>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Student Class *
                </label>
                <select className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none">
                  <option>Dropper</option>
                  <option>12th</option>
                  <option>11th</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Exam Type *
                </label>
                <select className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none">
                  <option>NEET</option>
                  <option>JEE</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  City
                </label>
                <input
                  type="text"
                  placeholder="City"
                  className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  How Can We Help?
                </label>
                <select className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none">
                  <option>Backlog Management</option>
                  <option>Doubt Solving</option>
                  <option>Mentorship</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="mt-8 w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-md transition hover:cursor-pointer"
            >
              Send
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
