'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { FaInstagram, FaPhoneAlt, FaMapMarkerAlt, FaStar } from 'react-icons/fa'
import toast, { Toaster } from 'react-hot-toast'

const menuItems = [
  {
    title: 'Signature Espresso',
    price: '$8',
    description: 'Rich handcrafted espresso with bold flavor.'
  },
  {
    title: 'Bohemian Latte',
    price: '$10',
    description: 'Creamy artisan latte inspired by Haight culture.'
  },
  {
    title: 'Cold Brew Reserve',
    price: '$12',
    description: 'Slow steeped coffee with smooth luxurious finish.'
  },
  {
    title: 'Breakfast Burrito',
    price: '$14',
    description: 'Fresh breakfast burrito with cafe-style flavors.'
  }
]

const galleryImages = [
  '/images/gallery1.jpg',
  '/images/gallery2.jpg',
  '/images/gallery3.jpg',
  '/images/gallery4.jpg',
]

export default function Home() {

  const handleReservation = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    toast.success('Reservation request submitted!')
  }

  return (
    <main className="bg-black text-white overflow-hidden">

      <Toaster position="top-right" />

      {/* NAVBAR */}
      <nav className="fixed w-full z-50 backdrop-blur-lg bg-black/40 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              width={50}
              height={50}
              alt="Logo"
              className="rounded-full"
            />

            <h1 className="text-xl md:text-2xl font-bold tracking-wide">
              The Coffee Lama
            </h1>
          </div>

          <div className="hidden md:flex gap-8 text-sm tracking-widest uppercase text-gray-300">
            <a href="#about">About</a>
            <a href="#menu">Menu</a>
            <a href="#gallery">Gallery</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>


      {/* HERO */}
      <section className="relative h-screen flex items-center justify-center text-center">

        <Image
          src="/images/hero.jpg"
          fill
          alt="Hero"
          className="object-cover opacity-50"
        />

        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 px-4 max-w-4xl">

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-8xl font-bold leading-tight"
          >
            Coffee Meets
            <span className="block text-amber-400">Haight-Ashbury Soul</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 text-lg md:text-2xl text-gray-300 leading-8"
          >
            Specialty coffee, artisan vibes, and modern bohemian culture in the heart of San Francisco.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="mt-10 flex flex-col md:flex-row gap-4 justify-center"
          >

            <a
              href="#menu"
              className="px-8 py-4 bg-white text-black rounded-full font-semibold hover:scale-105 transition-all"
            >
              Explore Menu
            </a>

            <a
              href="#reservation"
              className="px-8 py-4 border border-white rounded-full hover:bg-white hover:text-black transition-all"
            >
              Reserve Table
            </a>
          </motion.div>
        </div>
      </section>


      {/* ABOUT */}
      <section id="about" className="py-28 px-6 md:px-20 text-center">

        <motion.h2
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold mb-8"
        >
          About The Coffee Lama
        </motion.h2>

        <p className="max-w-4xl mx-auto text-gray-400 text-lg leading-9">
          Located at 1300 Haight Street in San Francisco, The Coffee Lama blends specialty coffee culture with the artistic soul of Haight-Ashbury. The cafe serves handcrafted espresso, pour-overs, seasonal drinks, pastries, breakfast burritos, and artisan cafe experiences in a modern yet cozy environment.
        </p>
      </section>


      {/* MENU */}
      <section id="menu" className="py-28 px-6 md:px-20 bg-zinc-950">

        <h2 className="text-4xl md:text-6xl font-bold text-center mb-20">
          Signature Menu
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {menuItems.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="border border-zinc-800 rounded-3xl p-8 bg-zinc-900/50 backdrop-blur-lg"
            >
              <h3 className="text-2xl font-bold mb-3">
                {item.title}
              </h3>

              <p className="text-gray-400 mb-6 leading-7">
                {item.description}
              </p>

              <span className="text-amber-400 text-xl font-semibold">
                {item.price}
              </span>
            </motion.div>
          ))}

        </div>
      </section>


      {/* GALLERY */}
      <section id="gallery" className="py-28 px-6 md:px-20">

        <h2 className="text-4xl md:text-6xl font-bold text-center mb-20">
          Gallery
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

          {galleryImages.map((img, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="overflow-hidden rounded-3xl"
            >
              <Image
                src={img}
                width={600}
                height={600}
                alt="Gallery"
                className="object-cover h-[350px] w-full hover:scale-110 transition-all duration-700"
              />
            </motion.div>
          ))}

        </div>
      </section>


      {/* REVIEWS */}
      <section className="py-28 px-6 md:px-20 bg-zinc-950">

        <h2 className="text-4xl md:text-6xl font-bold text-center mb-20">
          Google Reviews
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {[1, 2, 3].map((review) => (
            <motion.div
              key={review}
              whileHover={{ y: -10 }}
              className="border border-zinc-800 rounded-3xl p-8"
            >

              <div className="flex gap-1 text-yellow-400 mb-5">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>

              <p className="text-gray-400 leading-8">
                Amazing atmosphere, premium coffee quality, and one of the best cafe experiences in San Francisco.
              </p>
            </motion.div>
          ))}

        </div>
      </section>


      {/* RESERVATION */}
      <section id="reservation" className="py-28 px-6 md:px-20">

        <h2 className="text-4xl md:text-6xl font-bold text-center mb-20">
          Reserve Your Experience
        </h2>

        <form
          onSubmit={handleReservation}
          className="max-w-3xl mx-auto grid gap-6"
        >

          <input
            type="text"
            placeholder="Full Name"
            required
            className="bg-zinc-900 border border-zinc-700 p-5 rounded-2xl"
          />

          <input
            type="email"
            placeholder="Email Address"
            required
            className="bg-zinc-900 border border-zinc-700 p-5 rounded-2xl"
          />

          <input
            type="date"
            required
            className="bg-zinc-900 border border-zinc-700 p-5 rounded-2xl"
          />

          <textarea
            rows={5}
            placeholder="Special Request"
            className="bg-zinc-900 border border-zinc-700 p-5 rounded-2xl"
          />

          <button
            type="submit"
            className="bg-white text-black py-5 rounded-full font-semibold hover:scale-105 transition-all"
          >
            Book Reservation
          </button>

        </form>
      </section>


      {/* INSTAGRAM */}
      <section className="py-28 px-6 md:px-20 bg-zinc-950 text-center">

        <FaInstagram className="text-6xl mx-auto mb-8" />

        <h2 className="text-4xl md:text-6xl font-bold mb-6">
          Instagram
        </h2>

        <p className="text-gray-400 text-lg mb-10">
          Follow our coffee journey & Haight Street vibes.
        </p>

        <a
          href="https://instagram.com"
          target="_blank"
          className="inline-block border border-white px-10 py-5 rounded-full hover:bg-white hover:text-black transition-all"
        >
          @thecoffeelama
        </a>
      </section>


      {/* CONTACT */}
      <section id="contact" className="py-28 px-6 md:px-20 text-center">

        <h2 className="text-4xl md:text-6xl font-bold mb-16">
          Visit Us
        </h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

          <div className="border border-zinc-800 rounded-3xl p-10">
            <FaMapMarkerAlt className="text-4xl mx-auto mb-5 text-amber-400" />
            <p className="text-gray-400 leading-8">
              1300 Haight St, San Francisco, CA 94117
            </p>
          </div>

          <div className="border border-zinc-800 rounded-3xl p-10">
            <FaPhoneAlt className="text-4xl mx-auto mb-5 text-amber-400" />
            <p className="text-gray-400">
              +1 (415) 865-0929
            </p>
          </div>

          <div className="border border-zinc-800 rounded-3xl p-10">
            <FaInstagram className="text-4xl mx-auto mb-5 text-amber-400" />
            <p className="text-gray-400">
              @thecoffeelama
            </p>
          </div>

        </div>
      </section>


      {/* FOOTER */}
      <footer className="py-10 border-t border-zinc-900 text-center text-gray-500">
        © 2026 The Coffee Lama — Crafted with luxury & coffee culture.
      </footer>

    </main>
  )
}