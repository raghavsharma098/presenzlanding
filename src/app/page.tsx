'use client'

import Image from 'next/image'

// Image constants from Figma
const imgRectangle43301 = 'https://www.figma.com/api/mcp/asset/7691d037-e081-4b35-b5cf-8bb6836ea38d'
const img10 = 'https://www.figma.com/api/mcp/asset/b81db476-45ae-4080-aa92-acd42ba6b2af'
const img11 = 'https://www.figma.com/api/mcp/asset/e3541cd8-1856-4216-892b-71f5e4ac381b'
const imgRectangle43303 = 'https://www.figma.com/api/mcp/asset/7e1da179-7276-4268-a214-f0752e66ba9b'
const imgRectangle43304 = 'https://www.figma.com/api/mcp/asset/e9510b26-bd5a-43b2-8b15-37f115026447'
const imgRectangle43305 = 'https://www.figma.com/api/mcp/asset/dae97cad-598a-4f18-a7a6-5a6912711cdc'
const imgRectangle43306 = 'https://www.figma.com/api/mcp/asset/41910d75-5844-41d8-a7a4-8b54a42d6923'
const img19 = 'https://www.figma.com/api/mcp/asset/4b7e79d6-baa5-4684-8551-1844ab5e70db'
const img1 = 'https://www.figma.com/api/mcp/asset/a8ea93a9-f80e-4d11-acd7-10897a039e9e'
const img2 = 'https://www.figma.com/api/mcp/asset/d9c9aaf5-7ce0-453f-aa8e-fde0d37c055b'
const img3 = 'https://www.figma.com/api/mcp/asset/fce40891-4197-4037-95e4-458dd19b47d5'
const img6 = 'https://www.figma.com/api/mcp/asset/a594673a-6f31-4a63-8ec6-55f95e90061c'
const imgRectangle43307 = 'https://www.figma.com/api/mcp/asset/2c72babf-7bff-4d4a-a578-30cdaeb59ef1'
const img22 = 'https://www.figma.com/api/mcp/asset/ff42e234-0436-41cf-b756-235c8c3aab1c'
const img25 = 'https://www.figma.com/api/mcp/asset/15ad7862-18b7-4039-b977-7d31c137f6a9'
const img30 = 'https://www.figma.com/api/mcp/asset/989264cb-07fa-4f3f-b803-0f9e280bd177'
const img33 = 'https://www.figma.com/api/mcp/asset/af80ecbb-fcd8-401e-a94f-f2e23ba3ace9'
// The Experience section with all 5 iPhones
const imgExperiencePhones = 'https://www.figma.com/api/mcp/asset/af80ecbb-fcd8-401e-a94f-f2e23ba3ace9'

type IconProps = {
  className?: string
}

function Icon({ className = 'size-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M15.5 1h-8C6.12 1 5 2.12 5 3.5v17C5 21.88 6.12 23 7.5 23h8c1.38 0 2.5-1.12 2.5-2.5v-17C18 2.12 16.88 1 15.5 1zm-4 21c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm4.5-4H7V4h9v14z" />
    </svg>
  )
}

function Footer() {
  return (
    <footer
      className="w-full py-12 px-4 sm:px-6 lg:px-8"
      style={{
        backgroundImage:
          'linear-gradient(99.61710580599892deg, rgba(204, 235, 255, 0.25) 0.23963%, rgb(255, 255, 255) 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Top navigation */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8 pb-8 border-b border-gray-300">
          <nav className="flex flex-wrap gap-4">
            <a href="#" className="text-sm font-medium text-gray-800 hover:opacity-70">Home</a>
            <a href="#" className="text-sm font-medium text-gray-800 hover:opacity-70">Services</a>
            <a href="#" className="text-sm font-medium text-gray-800 hover:opacity-70">Blog</a>
            <a href="#" className="text-sm font-medium text-gray-800 hover:opacity-70">Help Center</a>
            <a href="#" className="text-sm font-medium text-gray-800 hover:opacity-70">About</a>
          </nav>
        </div>

        {/* Bottom info */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8 pt-8">
          <p className="text-sm font-medium text-gray-600">Presenz @ 202X. All rights reserved.</p>
          
          {/* Social icons */}
          <div className="flex gap-4">
            <a href="#" className="w-6 h-6 text-gray-600 hover:text-gray-800">
              <img src={img1} alt="Facebook" className="w-full h-full" />
            </a>
            <a href="#" className="w-6 h-6 text-gray-600 hover:text-gray-800">
              <img src={img2} alt="Twitter" className="w-full h-full" />
            </a>
            <a href="#" className="w-6 h-6 text-gray-600 hover:text-gray-800">
              <img src={img3} alt="Instagram" className="w-full h-full" />
            </a>
            <a href="#" className="w-6 h-6 text-gray-600 hover:text-gray-800">
              <img src={img6} alt="LinkedIn" className="w-full h-full" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function LandingPage() {
  return (
    <div className="bg-white w-full">
      {/* Fixed Header/Navigation */}
      <header
        className="fixed top-0 left-0 right-0 h-16 z-50 w-full"
        style={{
          backgroundImage:
            'linear-gradient(90deg, rgba(43, 77, 255, 0.1) 0%, rgba(163, 177, 255, 0.1) 31.988%, rgba(255, 255, 255, 0.1) 56.731%, rgba(43, 77, 255, 0.1) 95.192%)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-black rounded-full" />
            <span className="font-medium text-lg text-black hidden sm:inline">
              Site<span className="font-light">Logo</span>
            </span>
          </div>

          {/* Navigation Menu */}
          <nav className="hidden md:flex gap-8 items-center flex-1 ml-16">
            <a href="#" className="text-black text-sm font-normal hover:opacity-70 transition">About</a>
            <a href="#" className="text-black text-sm font-normal hover:opacity-70 transition">Features</a>
            <a href="#" className="text-black text-sm font-normal hover:opacity-70 transition">Pricing</a>
            <a href="#" className="text-black text-sm font-normal hover:opacity-70 transition">Gallery</a>
            <a href="#" className="text-black text-sm font-normal hover:opacity-70 transition">Team</a>
          </nav>

          {/* Right side controls */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button className="text-black text-sm font-normal hidden sm:block hover:opacity-70 transition">En</button>
            <Icon className="size-5 sm:size-6 text-black" />
            <button className="border border-black text-black px-3 sm:px-4 py-1 rounded text-xs sm:text-sm font-normal hover:bg-black hover:text-white transition">
              Log In
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section 
        className="relative w-full pt-20 pb-8 sm:pt-24 sm:pb-12 md:pt-32 md:pb-16 lg:pt-40 lg:pb-20 min-h-screen md:min-h-[700px]"
        style={{
          backgroundImage: `url('${imgRectangle43301}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(-69.38094898106263deg, rgba(255, 255, 255, 0) 0.12235%, rgba(212, 144, 255, 0.3) 60.319%, rgba(255, 238, 151, 0.4) 72.124%, rgba(255, 255, 255, 0.8) 82.513%, rgba(255, 255, 255, 0.8) 94.318%)',
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl">
            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 text-presenz-light">
              Different Vibes.<br />Different Places
            </h1>
            <p className="text-lg sm:text-2xl md:text-4xl font-black text-presenz-blue mb-4">
              Just PRESENZ.
            </p>
            
            {/* Subheadline */}
            <p className="text-base sm:text-lg md:text-xl text-presenz-light mb-8 max-w-md">
              Discover art, music, fashion, culture happening live near you.
            </p>

            {/* CTA Button */}
            <button className="bg-[#2b4dff] hover:bg-blue-700 text-white font-semibold py-2 sm:py-3 px-6 sm:px-8 rounded-full transition mb-8 text-sm sm:text-base">
              Leave a Presenz
            </button>

            {/* App Store Badges */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <img src={img10} alt="Google Play" className="h-12 sm:h-14 w-auto" />
              <img src={img11} alt="App Store" className="h-12 sm:h-14 w-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left side text */}
            <div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-slate-900 to-blue-600 bg-clip-text text-transparent">
                A new way to experience culture.
              </h2>
              <p className="text-lg sm:text-xl text-presenz-light leading-relaxed">
                Presenz brings together live art, music, fashion, cinema, and city energy into one living map visible only while it's happening.
              </p>
            </div>

            {/* Right side - Event cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Art Card */}
              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-lg hover:shadow-xl transition">
                <div className="bg-red-50 inline-block px-3 py-1 rounded-full mb-4">
                  <span className="text-purple-600 font-bold text-xs">ART</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Contemporary Exhibition</h3>
                <p className="text-gray-600 font-normal mb-2">Fondation Beyeler</p>
                <p className="text-gray-600 text-sm mb-4">Now - 6:00 PM</p>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 bg-green-500 rounded-full" />
                  <span className="text-green-500 font-bold text-sm">LIVE NOW</span>
                </div>
              </div>

              {/* Music Card */}
              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-lg hover:shadow-xl transition">
                <div className="bg-blue-50 inline-block px-3 py-1 rounded-full mb-4">
                  <span className="text-blue-600 font-bold text-xs">MUSIC</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Jazz Night Sessions</h3>
                <p className="text-gray-600 font-normal mb-2">Blue Note Club</p>
                <p className="text-gray-600 text-sm mb-4">8:00 PM - Late</p>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 bg-green-500 rounded-full" />
                  <span className="text-green-500 font-bold text-sm">LIVE NOW</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Section */}
      <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-slate-900 to-blue-600 bg-clip-text text-transparent">
              Explore by category
            </h2>
            <p className="text-lg sm:text-xl text-presenz-light">
              Discover what's happening now across the city
            </p>
          </div>

          {/* Category Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
            {[
              { img: imgRectangle43303, shadow: 'shadow-[0px_4px_40px_0px_#007dd1]' },
              { img: imgRectangle43304, shadow: 'shadow-[0px_4px_40px_0px_#ff3d8b]' },
              { img: imgRectangle43305, shadow: 'shadow-[0px_4px_40px_0px_#8ab83f]' },
              { img: imgRectangle43306, shadow: 'shadow-[0px_4px_40px_0px_#082def]' },
            ].map((card, idx) => (
              <div
                key={idx}
                className={`relative h-64 sm:h-72 md:h-80 rounded-2xl border-2 border-white ${card.shadow} overflow-hidden hover:scale-105 transition duration-300`}
              >
                <img
                  src={card.img}
                  alt={`Category ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* Pagination dots */}
          <div className="flex justify-center gap-2">
            {[0, 1, 2, 3].map((idx) => (
              <button
                key={idx}
                className={`w-2 h-2 rounded-full transition ${idx === 0 ? 'bg-presenz-blue' : 'bg-gray-300'}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* iPhone Section */}
      <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* iPhone mockup */}
            <div className="flex justify-center order-2 md:order-1">
              <div className="relative w-full max-w-xs">
                <img
                  src={img19}
                  alt="iPhone mockup"
                  className="w-full h-auto"
                />
              </div>
            </div>

            {/* Content */}
            <div className="order-1 md:order-2">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-slate-900 bg-clip-text text-transparent">
                See what's happening.
                <br />
                Where it's happening.
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-presenz-light mb-8">
                Every pulse appears live on the map, exactly where the moment exists and disappears automatically after 48 hours.
              </p>
              <button className="bg-presenz-blue hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full transition text-sm sm:text-base">
                Open Live Pulse
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* No profiles section */}
      <section 
        className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8 relative"
        style={{
          backgroundImage: `url('${imgRectangle43307}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(106.24443581631037deg, rgba(255, 255, 255, 0) 1.9049%, rgba(212, 144, 255, 0.3) 62.346%, rgba(255, 238, 151, 0.4) 74.151%, rgba(255, 255, 255, 0.8) 84.54%, rgba(255, 255, 255, 0.8) 96.345%)',
          }}
        />

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-700 mb-4">
            No profiles.
          </h2>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-700 mb-4">
            No Followers.
          </h2>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-700 mb-6">
            No filters.
          </h2>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-blue-600">
            Just Presenz.
          </h2>
        </div>
      </section>

      {/* The Experience Section */}
      <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-yellow-50 via-pink-50 to-purple-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-2 bg-gradient-to-r from-slate-900 to-blue-600 bg-clip-text text-transparent">
              The Experience
            </h2>
            <p className="text-lg sm:text-xl text-presenz-light">
              From Discovery to Creation
            </p>
          </div>

          {/* iPhone mockups with gradient background */}
          <div className="relative">
            <div className="flex justify-center">
              <img
                src="https://www.figma.com/api/mcp/asset/af80ecbb-fcd8-401e-a94f-f2e23ba3ace9"
                alt="The Experience - iPhone mockups"
                className="w-full max-w-5xl h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}
