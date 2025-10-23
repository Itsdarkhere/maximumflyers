'use client';

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="bg-yellow-500 text-black px-6 py-2 rounded-full font-semibold hover:bg-yellow-400 transition-all hover:scale-105">
              Learn More
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-yellow-500 hover:text-yellow-400 transition-colors"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {isMenuOpen && (
        <div
          className="fixed top-[73px] left-0 right-0 w-full bg-black/95 backdrop-blur-lg border-b border-yellow-500/20 md:hidden z-40"
        >
          <div className="flex flex-col gap-3 p-6">
            <a
              href="#about"
              onClick={() => setIsMenuOpen(false)}
              className="group relative inline-flex items-center justify-center px-6 py-3 text-base font-bold text-black bg-yellow-500 rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/50"
            >
              <span className="relative z-10">Learn More</span>
            </a>
            <a
              href="#social"
              onClick={() => setIsMenuOpen(false)}
              className="inline-flex items-center justify-center px-6 py-3 text-base font-bold text-yellow-500 border-2 border-yellow-500 rounded-full transition-all hover:bg-yellow-500/10"
            >
              Connect With Us
            </a>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="/skydiving_1.jpeg"
            alt="Skydiving sunset"
            fill
            className="object-cover opacity-40"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90"></div>
        </div>

        <div className="relative z-10 px-6 py-20 max-w-7xl mx-auto w-full">
          {/* Mobile Layout - Centered */}
          <div className="md:hidden flex flex-col items-center text-center">
            <div className=" shadow-2xl mb-12">
              <Image
                src="/maximum_logo.jpeg"
                alt="MaximumFlyers"
                width={300}
                height={300}
                className="drop-shadow-2xl w-48 h-48"
              />
            </div>
            <h1 className="text-5xl sm:text-5xl md:text-6xl font-bold mb-6 text-white leading-tight">
              Experience The<br />
              <span className="text-yellow-500">Ultimate Rush</span>
            </h1>
            <p className="text-base sm:text-lg mb-8 text-gray-300 leading-relaxed">
              Join the skies with MaximumFlyers - where adrenaline meets freedom at 13,000 feet
            </p>
            <div className="hidden md:flex flex-col sm:flex-row gap-3 justify-center w-full">
              <a href="#about" className="group relative inline-flex items-center justify-center px-6 py-3 text-sm sm:text-base font-bold text-black bg-yellow-500 rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/50">
                <span className="relative z-10">Learn More</span>
              </a>
              <a href="#social" className="inline-flex items-center justify-center px-6 py-3 text-sm sm:text-base font-bold text-yellow-500 border-2 border-yellow-500 rounded-full transition-all hover:bg-yellow-500/10">
                Connect With Us
              </a>
            </div>
          </div>

          {/* Desktop Layout - Logo Left, Content Right */}
          <div className="hidden md:flex items-center justify-between gap-12 lg:gap-16">
            <div className="flex-shrink-0">
              <div className="relative">
                <div className="absolute inset-0 bg-yellow-500/20 blur-3xl rounded-full"></div>
                <Image
                  src="/maximum_logo.jpeg"
                  alt="MaximumFlyers"
                  width={300}
                  height={300}
                  className="relative drop-shadow-2xl w-72 h-72 lg:w-80 lg:h-80"
                />
              </div>
            </div>
            <div className="flex-1 text-left">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-white leading-tight">
                Experience The<br />
                <span className="text-yellow-500">Ultimate Rush</span>
              </h1>
              <p className="text-xl md:text-2xl mb-10 text-gray-300 leading-relaxed max-w-2xl">
                Join the skies with MaximumFlyers - where adrenaline meets freedom at 13,000 feet
              </p>
              <div className="flex gap-4">
                <a href="#about" className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-black bg-yellow-500 rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/50">
                  <span className="relative z-10">Learn More</span>
                </a>
                <a href="#social" className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-yellow-500 border-2 border-yellow-500 rounded-full transition-all hover:bg-yellow-500/10">
                  Connect With Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-gradient-to-b from-black via-zinc-950 to-zinc-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              About <span className="text-yellow-500">MaximumFlyers</span>
            </h2>
            <div className="w-24 h-1 bg-yellow-500 mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative group order-2 md:order-1">
              <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
              <div className="relative h-96 md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/skydiving_2.jpeg"
                  alt="Skydiving experience"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="space-y-6 order-1 md:order-2">
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                At MaximumFlyers, we believe in pushing boundaries and experiencing life at its fullest.
                With over 15 years of experience in the skydiving industry, our certified instructors
                ensure your safety while delivering an unforgettable adrenaline rush.
              </p>
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                Whether you're a first-time jumper or an experienced skydiver, we offer tailored
                experiences that will leave you breathless and craving more.
              </p>
              <div className="flex flex-col md:grid md:grid-cols-3 gap-4 md:gap-4 pt-8 max-w-md md:max-w-none mx-auto">
                <div className="text-center p-6 md:p-4 bg-black/50 rounded-xl border border-yellow-500/20 hover:border-yellow-500/50 transition-all">
                  <div className="text-5xl md:text-3xl lg:text-4xl font-bold text-yellow-500 mb-2">15+</div>
                  <div className="text-sm md:text-xs text-gray-400 uppercase tracking-wide">Years Experience</div>
                </div>
                <div className="text-center p-6 md:p-4 bg-black/50 rounded-xl border border-yellow-500/20 hover:border-yellow-500/50 transition-all">
                  <div className="text-5xl md:text-3xl lg:text-4xl font-bold text-yellow-500 mb-2">5K+</div>
                  <div className="text-sm md:text-xs text-gray-400 uppercase tracking-wide">Jumps Completed</div>
                </div>
                <div className="text-center p-6 md:p-4 bg-black/50 rounded-xl border border-yellow-500/20 hover:border-yellow-500/50 transition-all">
                  <div className="text-5xl md:text-3xl lg:text-4xl font-bold text-yellow-500 mb-2">100%</div>
                  <div className="text-sm md:text-xs text-gray-400 uppercase tracking-wide">Safety Record</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      {/* <section id="services" className="py-20 px-6 bg-zinc-900">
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
      </section> */}

      {/* Contact Section */}
      {/* <section id="contact" className="py-20 px-6 bg-gradient-to-b from-zinc-900 to-black">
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
          </div> */}

          {/* Social Media Links */}
      <section id="social" className="py-24 px-6 bg-gradient-to-b from-zinc-900 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-yellow-500">Connect</span> With Us
            </h2>
            <p className="text-gray-400 text-lg">Follow our adventures and stay updated</p>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <a
              href="https://facebook.com/maximumflyers"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-black p-6 rounded-2xl hover:bg-yellow-500 transition-all duration-300 hover:scale-110 border border-yellow-500/20 hover:border-yellow-500"
              aria-label="Facebook"
            >
              <svg className="w-8 h-8 text-yellow-500 group-hover:text-black transition-colors" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a
              href="https://instagram.com/maximumflyers"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-black p-6 rounded-2xl hover:bg-yellow-500 transition-all duration-300 hover:scale-110 border border-yellow-500/20 hover:border-yellow-500"
              aria-label="Instagram"
            >
              <svg className="w-8 h-8 text-yellow-500 group-hover:text-black transition-colors" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a
              href="https://twitter.com/maximumflyers"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-black p-6 rounded-2xl hover:bg-yellow-500 transition-all duration-300 hover:scale-110 border border-yellow-500/20 hover:border-yellow-500"
              aria-label="Twitter"
            >
              <svg className="w-8 h-8 text-yellow-500 group-hover:text-black transition-colors" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a
              href="https://youtube.com/@maximumflyers"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-black p-6 rounded-2xl hover:bg-yellow-500 transition-all duration-300 hover:scale-110 border border-yellow-500/20 hover:border-yellow-500"
              aria-label="YouTube"
            >
              <svg className="w-8 h-8 text-yellow-500 group-hover:text-black transition-colors" fill="currentColor" viewBox="0 0 24 24">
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
