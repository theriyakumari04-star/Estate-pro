
import { useState } from "react";
export default function RealEstateWebsite() {
  
  const properties = [
    
    {
      title: "Luxury Villa",
      location: "Goa, India",
      price: "₹2.5 Cr",
      image:
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop",
      features: ["5 Beds", "4 Baths", "Swimming Pool", "Garden"],
    },
    {
      title: "Modern Apartment",
      location: "Mumbai, India",
      price: "₹1.2 Cr",
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop",
      features: ["3 Beds", "2 Baths", "Balcony", "Gym Access"],
    },
    {
      title: "Family House",
      location: "Delhi, India",
      price: "₹95 Lakh",
      image:
        "https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=1200&auto=format&fit=crop",
      features: ["4 Beds", "3 Baths", "Parking", "Play Area"],
    },
    
  ];
  const [formData, setFormData] = useState({
  name: "",
  email: "",
  phone: "",
  location: "",
  budget: "",
  type: "",
  agree: false,
});
const handleRegister = () => {
  if (
    !formData.name ||
    !formData.email ||
    !formData.phone ||
    !formData.location ||
    !formData.budget ||
    !formData.type
  ) {
    alert("⚠️ Please fill all fields before submitting!");
    return;
  }

  if (!formData.agree) {
    alert("⚠️ Please accept Checkbox!");
    return;
  }

  alert("🎉 Registration Successful for Premium Access!");

  setFormData({
    name: "",
    email: "",
    phone: "",
    location: "",
    budget: "",
    type: "",
    agree: false,
  });
};
  return (
    <div className="bg-[#050816] text-white overflow-x-hidden min-h-screen">
      {/* ANIMATED BACKGROUND */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-[140px] animate-pulse"></div>

        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[140px] animate-pulse"></div>

        <div className="absolute top-1/2 left-1/2 w-[350px] h-[350px] bg-pink-500/20 rounded-full blur-[120px] animate-bounce"></div>
      </div>

      {/* NAVBAR */}
      <header className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center text-xl font-bold shadow-lg">
              E
            </div>

            <h1 className="text-3xl font-black bg-gradient-to-r from-cyan-300 to-purple-400 bg-clip-text text-transparent">
              EstatePro
            </h1>
          </div>

          <nav className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#home" className="hover:text-cyan-300 transition">
              Home
            </a>

            <a href="#properties" className="hover:text-cyan-300 transition">
              Properties
            </a>

            <a href="#about" className="hover:text-cyan-300 transition">
              About
            </a>

            <a href="#contact" className="hover:text-cyan-300 transition">
              Contact
            </a>
          </nav>

          <button
  onClick={() => document.getElementById("register")?.scrollIntoView({ behavior: "smooth" })}
  className="bg-gradient-to-r from-cyan-400 to-purple-500 px-6 py-3 rounded-full font-semibold hover:scale-105 transition duration-300 shadow-lg"
>
  Get Started
</button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center px-6 text-center"
      >
        {/* FIXED IMAGE ERROR */}
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1400&auto=format&fit=crop"
          alt="Luxury Home"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-[#050816]/60 to-[#050816]"></div>

        {/* FLOATING ELEMENTS */}
        <div className="absolute top-32 left-10 w-20 h-20 border border-cyan-400/40 rounded-full animate-spin"></div>

        <div className="absolute bottom-32 right-10 w-28 h-28 border border-purple-400/40 rounded-full animate-ping"></div>

        <div className="relative z-10 max-w-5xl">
          <p className="uppercase tracking-[10px] text-cyan-300 text-sm mb-6">
            Premium Real Estate
          </p>

          <h2 className="text-6xl md:text-8xl font-black leading-tight mb-8">
            <span className="bg-gradient-to-r from-cyan-300 via-white to-purple-400 bg-clip-text text-transparent">
              Find Your
            </span>
            <br />
            Dream Home
          </h2>

          <p className="text-gray-300 text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Explore luxury villas, modern apartments and premium properties
            with immersive experiences and futuristic design.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button className="bg-gradient-to-r from-cyan-400 to-purple-500 px-10 py-5 rounded-full font-bold hover:scale-105 transition duration-300 shadow-2xl">
              Explore Properties
            </button>

            <button className="border border-white/20 backdrop-blur-xl px-10 py-5 rounded-full hover:bg-white hover:text-black transition duration-300">
              Book Virtual Tour
            </button>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 px-6 -mt-20 relative z-20">
        {[
          ["500+", "Luxury Homes"],
          ["98%", "Happy Clients"],
          ["50+", "Prime Cities"],
          ["24/7", "Support"],
        ].map((item, index) => (
          <div
            key={index}
            className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-8 text-center hover:-translate-y-2 transition duration-500"
          >
            <h3 className="text-4xl font-bold bg-gradient-to-r from-cyan-300 to-purple-400 bg-clip-text text-transparent">
              {item[0]}
            </h3>

            <p className="text-gray-300 mt-3">{item[1]}</p>
          </div>
        ))}
      </section>

      {/* PROPERTIES */}
      <section id="properties" className="py-28 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-cyan-300 uppercase tracking-[6px] mb-3">
            Featured Collection
          </p>

          <h2 className="text-5xl font-black bg-gradient-to-r from-cyan-300 to-purple-400 bg-clip-text text-transparent">
            Premium Properties
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {properties.map((property, index) => (
            <div
              key={index}
              className="group bg-white/5 border border-white/10 rounded-[30px] overflow-hidden backdrop-blur-xl hover:scale-[1.03] transition duration-500"
            >
              <div className="relative overflow-hidden h-80">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />

                <div className="absolute top-4 right-4 bg-gradient-to-r from-cyan-400 to-purple-500 px-4 py-2 rounded-full text-sm font-bold">
                  {property.price}
                </div>
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold mb-2">
                  {property.title}
                </h3>

                <p className="text-cyan-300 mb-5">
                  📍 {property.location}
                </p>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  {property.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className="bg-white/5 rounded-xl px-3 py-2 text-sm text-gray-300"
                    >
                      {feature}
                    </div>
                  ))}
                </div>

                <button className="w-full bg-gradient-to-r from-cyan-400 to-purple-500 py-4 rounded-2xl font-semibold hover:scale-105 transition duration-300">
                  Schedule Viewing
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="py-24 px-6 bg-gradient-to-r from-cyan-500/5 to-purple-500/5"
      >
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1200&auto=format&fit=crop"
              alt="About"
              className="rounded-[35px] shadow-2xl"
            />

            <div className="absolute -bottom-5 -right-5 bg-gradient-to-r from-cyan-400 to-purple-500 w-24 h-24 rounded-3xl flex items-center justify-center text-2xl font-bold">
              10+
            </div>
          </div>

          <div>
            <p className="text-cyan-300 uppercase tracking-[6px] mb-4">
              Why Choose Us
            </p>

            <h2 className="text-5xl font-black leading-tight mb-8">
              Smart Real Estate Experience
            </h2>

            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              We combine modern technology, premium customer service and luxury
              living experiences to help you find the perfect property.
            </p>

            <div className="space-y-4">
              {[
                "AI Powered Recommendations",
                "Virtual Property Tours",
                "Legal & Financial Support",
                "24/7 Premium Assistance",
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:translate-x-2 transition duration-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center">
                      ✓
                    </div>

                    <span>{item}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section
  id="register"
  className="py-24 px-6 bg-gradient-to-r from-purple-900/50 to-cyan-900/50"
>
  <div className="max-w-4xl mx-auto">
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-300 to-cyan-300 bg-clip-text text-transparent">
        Register for Exclusive Access
      </h2>
      <p className="text-gray-300 mt-4">
        Get premium property access & offers
      </p>
    </div>

    <div className="bg-white/5 backdrop-blur-2xl border border-purple-500/30 rounded-[35px] p-10">

      <div className="grid md:grid-cols-2 gap-6">

        {/* NAME */}
        <input
          type="text"
          value={formData.name}
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
          placeholder="Full Name"
          className="w-full bg-black/30 border border-purple-500/30 rounded-2xl px-5 py-4"
        />

        {/* EMAIL */}
        <input
          type="email"
          value={formData.email}
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })
          }
          placeholder="Email Address"
          className="w-full bg-black/30 border border-purple-500/30 rounded-2xl px-5 py-4"
        />

        {/* PHONE */}
        <input
          type="tel"
          value={formData.phone}
          onChange={(e) =>
            setFormData({ ...formData, phone: e.target.value })
          }
          placeholder="Phone Number"
          className="w-full bg-black/30 border border-purple-500/30 rounded-2xl px-5 py-4"
        />

        {/* LOCATION */}
        <select
          value={formData.location}
          onChange={(e) =>
            setFormData({ ...formData, location: e.target.value })
          }
          className="w-full bg-black/30 border border-purple-500/30 rounded-2xl px-5 py-4"
        >
          <option value="">Select City</option>
          <option>Mumbai</option>
          <option>Delhi</option>
          <option>Goa</option>
          <option>Bangalore</option>
        </select>

        {/* BUDGET */}
        <select
          value={formData.budget}
          onChange={(e) =>
            setFormData({ ...formData, budget: e.target.value })
          }
          className="w-full bg-black/30 border border-purple-500/30 rounded-2xl px-5 py-4"
        >
          <option value="">Budget Range</option>
          <option>₹50L - ₹1Cr</option>
          <option>₹1Cr - ₹2Cr</option>
          <option>₹2Cr+</option>
        </select>

        {/* TYPE */}
        <select
          value={formData.type}
          onChange={(e) =>
            setFormData({ ...formData, type: e.target.value })
          }
          className="w-full bg-black/30 border border-purple-500/30 rounded-2xl px-5 py-4"
        >
          <option value="">Property Type</option>
          <option>Apartment</option>
          <option>Villa</option>
          <option>Plot</option>
        </select>

      </div>

      {/* CHECKBOX */}
      <div className="mt-6 flex items-center">
        <input
          type="checkbox"
          checked={formData.agree}
          onChange={(e) =>
            setFormData({ ...formData, agree: e.target.checked })
          }
          className="mr-3 w-5 h-5 accent-purple-500"
        />
        <span className="text-gray-300">
          I agree to receive updates and offers
        </span>
      </div>

      {/* BUTTON */}
      <button
        onClick={handleRegister}
        className="w-full mt-8 bg-gradient-to-r from-purple-500 to-cyan-400 py-5 rounded-2xl font-bold hover:scale-105 transition duration-300"
      >
        Register Now for Premium Access
      </button>

    </div>
  </div>
</section>

      {/* CONTACT */}
<section id="contact" className="py-24 px-6">
  <div className="max-w-4xl mx-auto">
    
    <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-[35px] p-8">

      {/* HEADER */}
      <div className="text-center mb-8">
        <h2 className="text-4xl font-black bg-gradient-to-r from-cyan-300 to-purple-400 bg-clip-text text-transparent">
          Contact Us
        </h2>
        <p className="text-gray-400 mt-3">
          Get in touch with EstatePro team
        </p>
      </div>

      {/* COMPANY INFO (NEW) */}
      <div className="grid md:grid-cols-3 gap-4 text-center mb-8">
        
        <div className="bg-black/30 border border-white/10 rounded-2xl p-4">
          <p className="text-cyan-300 font-semibold">📍 Address</p>
          <p className="text-gray-300 text-sm mt-2">
            EstatePro HQ, Delhi, India
          </p>
        </div>

        <div className="bg-black/30 border border-white/10 rounded-2xl p-4">
          <p className="text-cyan-300 font-semibold">📞 Phone</p>
          <p className="text-gray-300 text-sm mt-2">
            +91 9876 999999
          </p>
        </div>

        <div className="bg-black/30 border border-white/10 rounded-2xl p-4">
          <p className="text-cyan-300 font-semibold">✉ Email</p>
          <p className="text-gray-300 text-sm mt-2">
            support@estatepro.com
          </p>
        </div>

      </div>

      {/* FORM (SMALL) */}
      <div className="grid md:grid-cols-2 gap-5">

        

        

        
      </div>

      

    </div>
  </div>
</section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-10 text-center text-gray-400">
        <p>© 2026 EstatePro — Luxury Real Estate Platform</p>
      </footer>
    </div>
  );
}