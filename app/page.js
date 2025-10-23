import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-50 border-b border-yellow-500/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/maximum_logo_2.jpeg"
              alt="MaximumFlyers Logo"
              width={50}
              height={50}
              className="rounded"
            />
            <span className="text-xl font-bold text-yellow-500">MaximumFlyers</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="hover:text-yellow-500 transition-colors">About</a>
            <a href="#services" className="hover:text-yellow-500 transition-colors">Services</a>
            <a href="#contact" className="hover:text-yellow-500 transition-colors">Contact</a>
            <a href="#book" className="bg-yellow-500 text-black px-6 py-2 rounded-full font-semibold hover:bg-yellow-400 transition-all hover:scale-105">
              Book Jump
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/skydiving_1.jpeg"
            alt="Skydiving sunset"
            fill
            className="object-cover opacity-50"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <Image
            src="/maximum_logo.jpeg"
            alt="MaximumFlyers"
            width={400}
            height={400}
            className="mx-auto mb-8 drop-shadow-2xl"
          />
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white drop-shadow-lg">
            Experience The Ultimate Rush
          </h1>
          <p className="text-xl md:text-2xl mb-12 text-gray-200 max-w-3xl mx-auto">
            Join the skies with MaximumFlyers - where adrenaline meets freedom at 13,000 feet
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#book" className="bg-yellow-500 text-black px-8 py-4 rounded-full text-lg font-bold hover:bg-yellow-400 transition-all hover:scale-105 shadow-xl">
              Book Your Jump
            </a>
            <a href="#about" className="border-2 border-yellow-500 text-yellow-500 px-8 py-4 rounded-full text-lg font-bold hover:bg-yellow-500 hover:text-black transition-all">
              Learn More
            </a>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-8 h-8 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gradient-to-b from-black to-zinc-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-yellow-500">
            About MaximumFlyers
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl">
              <Image
                src="/skydiving_2.jpeg"
                alt="Skydiving experience"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                At MaximumFlyers, we believe in pushing boundaries and experiencing life at its fullest.
                With over 15 years of experience in the skydiving industry, our certified instructors
                ensure your safety while delivering an unforgettable adrenaline rush.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Whether you're a first-time jumper or an experienced skydiver, we offer tailored
                experiences that will leave you breathless and craving more.
              </p>
              <div className="grid grid-cols-3 gap-6 pt-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-yellow-500 mb-2">15+</div>
                  <div className="text-sm text-gray-400">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-yellow-500 mb-2">5000+</div>
                  <div className="text-sm text-gray-400">Jumps Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-yellow-500 mb-2">100%</div>
                  <div className="text-sm text-gray-400">Safety Record</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 bg-zinc-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-yellow-500">
            Our Services
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-black border border-yellow-500/20 p-8 rounded-lg hover:border-yellow-500/50 transition-all hover:scale-105">
              <div className="text-5xl mb-4">🪂</div>
              <h3 className="text-2xl font-bold mb-4 text-yellow-500">Tandem Jumps</h3>
              <p className="text-gray-300 leading-relaxed">
                Perfect for first-timers. Jump strapped to an experienced instructor
                and enjoy the thrill without extensive training.
              </p>
            </div>
            <div className="bg-black border border-yellow-500/20 p-8 rounded-lg hover:border-yellow-500/50 transition-all hover:scale-105">
              <div className="text-5xl mb-4">🎓</div>
              <h3 className="text-2xl font-bold mb-4 text-yellow-500">Training Courses</h3>
              <p className="text-gray-300 leading-relaxed">
                Comprehensive training programs from beginner to advanced levels.
                Get certified and jump solo.
              </p>
            </div>
            <div className="bg-black border border-yellow-500/20 p-8 rounded-lg hover:border-yellow-500/50 transition-all hover:scale-105">
              <div className="text-5xl mb-4">📸</div>
              <h3 className="text-2xl font-bold mb-4 text-yellow-500">Video Packages</h3>
              <p className="text-gray-300 leading-relaxed">
                Capture your jump with professional photo and video packages.
                Relive the moment forever.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gradient-to-b from-zinc-900 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-yellow-500">
            Ready To Take The Leap?
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            Contact us today to book your unforgettable skydiving experience
          </p>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-zinc-900 p-6 rounded-lg border border-yellow-500/20">
              <div className="text-3xl mb-3">📧</div>
              <h3 className="font-bold mb-2 text-yellow-500">Email</h3>
              <p className="text-gray-300">info@maximumflyers.com</p>
            </div>
            <div className="bg-zinc-900 p-6 rounded-lg border border-yellow-500/20">
              <div className="text-3xl mb-3">📱</div>
              <h3 className="font-bold mb-2 text-yellow-500">Phone</h3>
              <p className="text-gray-300">+1 (555) SKY-DIVE</p>
            </div>
            <div className="bg-zinc-900 p-6 rounded-lg border border-yellow-500/20">
              <div className="text-3xl mb-3">📍</div>
              <h3 className="font-bold mb-2 text-yellow-500">Location</h3>
              <p className="text-gray-300">Skydive Center, USA</p>
            </div>
          </div>

          {/* Social Media Links */}
          <div id="social" className="flex justify-center gap-6">
            <a
              href="https://facebook.com/maximumflyers"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-zinc-900 p-4 rounded-full hover:bg-yellow-500 hover:text-black transition-all hover:scale-110 border border-yellow-500/20"
              aria-label="Facebook"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a
              href="https://instagram.com/maximumflyers"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-zinc-900 p-4 rounded-full hover:bg-yellow-500 hover:text-black transition-all hover:scale-110 border border-yellow-500/20"
              aria-label="Instagram"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a
              href="https://twitter.com/maximumflyers"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-zinc-900 p-4 rounded-full hover:bg-yellow-500 hover:text-black transition-all hover:scale-110 border border-yellow-500/20"
              aria-label="Twitter"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a
              href="https://youtube.com/@maximumflyers"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-zinc-900 p-4 rounded-full hover:bg-yellow-500 hover:text-black transition-all hover:scale-110 border border-yellow-500/20"
              aria-label="YouTube"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-yellow-500/20 py-8 px-6">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>&copy; 2025 MaximumFlyers. All rights reserved. | Pushing limits, defying gravity.</p>
        </div>
      </footer>
    </div>
  );
}
