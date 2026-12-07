"use client";

import { useState, type ChangeEvent } from "react";

const PHONE = "916378053842";
const wa = (text?: string) =>
  text
    ? `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`
    : `https://wa.me/${PHONE}`;
const whatsapp = wa("Namaste, mujhe astrology consultation ke baare mein jaankari chahiye.");

const services = [
  { icon: "❤️", title: "Love Problem Guidance", description: "प्यार और रिश्तों में आने वाली परेशानियों पर व्यक्तिगत ज्योतिषीय मार्गदर्शन।" },
  { icon: "💔", title: "Breakup Problem", description: "ब्रेकअप के बाद रिश्तों और आगे के फैसलों को समझने के लिए परामर्श।" },
  { icon: "💞", title: "One-Sided Love", description: "एकतरफा प्यार और अपनी भावनाओं से जुड़े सवालों पर मार्गदर्शन।" },
  { icon: "💌", title: "Ex-Relationship Guidance", description: "पुराने रिश्ते और दोबारा बातचीत से जुड़े सवालों पर सलाह।" },
  { icon: "💑", title: "Husband-Wife Disputes", description: "पति-पत्नी के रिश्तों और आपसी मतभेदों पर व्यक्तिगत परामर्श।" },
  { icon: "💍", title: "Marriage Problem", description: "शादी में देरी, विवाह और जीवनसाथी से जुड़े सवालों पर मार्गदर्शन।" },
  { icon: "🔮", title: "Kundli Matching", description: "विवाह से पहले कुंडली मिलान और अनुकूलता की जानकारी।" },
  { icon: "🪐", title: "Manglik Dosha", description: "मांगलिक दोष और कुंडली में मंगल की स्थिति का ज्योतिषीय अध्ययन।" },
  { icon: "✨", title: "Career Guidance", description: "करियर, नौकरी और काम से जुड़े फैसलों पर ज्योतिषीय सलाह।" },
  { icon: "💼", title: "Business & Finance", description: "व्यापार, धन और आर्थिक फैसलों से जुड़े सवालों पर मार्गदर्शन।" },
  { icon: "🌙", title: "Horoscope Reading", description: "राशि, ग्रहों और दैनिक जीवन से जुड़ी ज्योतिषीय जानकारी।" },
  { icon: "🙏", title: "Complete Kundli Analysis", description: "जन्म कुंडली, ग्रहों की स्थिति और जीवन के अलग-अलग पहलुओं का अध्ययन।" },
];

const packages = [
  { name: "Basic Consultation", price: "₹599", details: "Personal consultation" },
  { name: "Premium Consultation", price: "₹1,111", details: "Detailed personal guidance", popular: true },
  { name: "Special Consultation", price: "₹5,999", details: "Special consultation package" },
];

const benefits = [
  "Love Problem Guidance",
  "Relationship & Compatibility Consultation",
  "Breakup Situation Guidance",
  "One-Sided Love Consultation",
  "Ex-Partner Relationship Questions",
  "Husband-Wife Relationship Guidance",
  "Family Opposition in Love Marriage",
  "Marriage Delay Consultation",
  "Kundli Matching Guidance",
  "Manglik Dosha Analysis",
  "Personal Kundli Reading",
  "Career & Job Guidance",
  "Business & Financial Guidance",
  "Education-Related Guidance",
  "Horoscope & Zodiac Reading",
  "Planetary Position Analysis",
  "Personalized Consultation",
  "Private & Respectful Communication",
  "Easy WhatsApp Consultation",
  "Guidance Based on Your Questions",
  "Convenient Online Consultation",
];

const steps = [
  { icon: "💬", title: "WhatsApp Karein", text: "Hume WhatsApp par message bhejein ya neeche ka form bharein." },
  { icon: "📝", title: "Details Bhejein", text: "Apna naam, janm tithi, samay, sthan aur sawaal batayein." },
  { icon: "🔮", title: "Guidance Paayein", text: "Aapke sawaalon par personal ज्योतिषीय मार्गदर्शन milega." },
];

// ✅ Sirf REAL client reviews yahan daalein (client ki permission se).
// Jab tak list khali hai, Testimonials section page par nahi dikhega.
// Example:
// { name: "Priya S.", city: "Jaipur", text: "Bahut achhi aur clear guidance mili." },
const testimonials: { name: string; city: string; text: string }[] = [];

const faqs = [
  { q: "Consultation kaise hoti hai?", a: "Consultation WhatsApp par hoti hai. Aap apni details aur sawaal bhejte hain, aur aapko personal guidance di jaati hai." },
  { q: "Kya meri details private rehti hain?", a: "Haan, aapki jaankari sirf consultation ke liye use hoti hai aur private rakhi jaati hai." },
  { q: "Payment kaise karni hoti hai?", a: "Package choose karne ke baad WhatsApp par payment ka tareeka bataya jaata hai." },
  { q: "Kitna samay lagta hai?", a: "Aam taur par details milne ke baad guidance kuch ghanton mein di jaati hai. Detailed kundli analysis mein thoda zyada samay lag sakta hai." },
  { q: "Kya result guaranteed hota hai?", a: "Nahi. Astrology ek guidance hai, kisi result ki guarantee nahi di jaati. Faisle hamesha aapke apne hote hain." },
];

function BookingForm() {
  const [f, setF] = useState({
    name: "",
    dob: "",
    tob: "",
    place: "",
    service: services[0].title,
    problem: "",
  });
  const set =
    (k: string) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setF({ ...f, [k]: e.target.value });

  const submit = () => {
    const msg =
      `Namaste, mujhe consultation chahiye.\n\n` +
      `Naam: ${f.name}\n` +
      `Janm Tithi: ${f.dob}\n` +
      `Janm Samay: ${f.tob || "Pata nahi"}\n` +
      `Janm Sthan: ${f.place}\n` +
      `Service: ${f.service}\n` +
      `Sawaal: ${f.problem}`;
    window.open(wa(msg), "_blank", "noopener,noreferrer");
  };

  const input =
    "w-full rounded-xl border border-amber-400/20 bg-[#150b20] px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-amber-400";

  return (
    <div className="mx-auto max-w-2xl rounded-3xl border border-amber-400/30 bg-gradient-to-b from-[#281638] to-[#150b20] p-6 md:p-9">
      <div className="grid gap-4 md:grid-cols-2">
        <input className={input} placeholder="Aapka Naam *" value={f.name} onChange={set("name")} />
        <input className={input} type="date" value={f.dob} onChange={set("dob")} aria-label="Janm Tithi" />
        <input className={input} type="time" value={f.tob} onChange={set("tob")} aria-label="Janm Samay" />
        <input className={input} placeholder="Janm Sthan (City) *" value={f.place} onChange={set("place")} />
      </div>
      <select className={`${input} mt-4`} value={f.service} onChange={set("service")}>
        {services.map((s) => (
          <option key={s.title} value={s.title}>{s.title}</option>
        ))}
      </select>
      <textarea
        className={`${input} mt-4 min-h-28`}
        placeholder="Apna sawaal ya problem likhein"
        value={f.problem}
        onChange={set("problem")}
      />
      <button
        type="button"
        onClick={() => {
          if (!f.name.trim() || !f.place.trim() || !f.dob) {
            alert("Kripya naam, janm tithi aur janm sthan bharein.");
            return;
          }
          submit();
        }}
        className="mt-6 w-full rounded-full bg-gradient-to-r from-amber-300 to-yellow-500 py-4 text-lg font-bold text-black shadow-lg shadow-amber-400/20 transition hover:scale-[1.02]"
      >
        💬 WhatsApp par Bhejein
      </button>
      <p className="mt-4 text-center text-xs text-gray-500">
        Button dabane par aapki details WhatsApp message ke roop mein khulengi. Aap bhejne se pehle edit kar sakte hain.
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0b0614] text-white scroll-smooth">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-amber-400/30 bg-gradient-to-r from-[#10071b] via-[#21102e] to-[#10071b] px-5 py-4 shadow-lg shadow-amber-400/5 backdrop-blur-xl md:px-12">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <a href="#home" className="group flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-amber-400/50 bg-amber-400/10 text-3xl text-amber-300 shadow-lg shadow-amber-400/10 transition group-hover:rotate-12">
              ॐ
            </div>
            <div>
              <p className="text-2xl font-extrabold tracking-wide text-amber-300">AstroGuide</p>
              <p className="text-[9px] tracking-[2px] text-amber-100/60">✦ COSMIC GUIDANCE ✦</p>
            </div>
          </a>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-gray-300 md:gap-x-7">
            <a href="#home" className="transition hover:text-amber-300">Home</a>
            <a href="#services" className="transition hover:text-amber-300">Services</a>
            <a href="#about" className="transition hover:text-amber-300">About</a>
            <a href="#packages" className="transition hover:text-amber-300">Packages</a>
            <a href="#faq" className="transition hover:text-amber-300">FAQ</a>
            <a href="#contact" className="transition hover:text-amber-300">Contact</a>
          </div>

          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-amber-300/50 bg-gradient-to-r from-amber-300 to-yellow-500 px-6 py-3 text-sm font-extrabold text-black shadow-lg shadow-amber-400/20 transition hover:-translate-y-1 hover:shadow-amber-400/40"
          >
            ✨ WhatsApp
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-br from-[#090411] via-[#1c0d2b] to-[#090411] px-5 py-20 md:px-16 md:py-24"
      >
        {/* PLANETS BACKGROUND (hero ke ANDAR, sirf desktop par) */}
        <div className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden opacity-30 md:block">
          <div className="absolute left-1/2 top-1/2 h-[950px] w-[950px] -translate-x-1/2 -translate-y-1/2 animate-[spin_65s_linear_infinite] rounded-full border border-purple-300/20">
            <span className="absolute -top-5 left-1/2 text-4xl">🪐</span>
            <span className="absolute right-[10%] top-[20%] text-3xl">🌍</span>
            <span className="absolute bottom-[10%] left-[20%] text-3xl">🔴</span>
          </div>
          <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 animate-[spin_45s_linear_infinite_reverse] rounded-full border border-amber-300/20">
            <span className="absolute -top-4 left-1/2 text-3xl">☀️</span>
            <span className="absolute right-0 top-1/2 text-3xl">🌕</span>
            <span className="absolute bottom-0 left-1/2 text-3xl">🟠</span>
          </div>
          <div className="absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 animate-[spin_35s_linear_infinite] rounded-full border border-purple-200/20">
            <span className="absolute -top-4 left-1/2 text-3xl">🔵</span>
            <span className="absolute bottom-[10%] right-[5%] text-3xl">✨</span>
            <span className="absolute bottom-[10%] left-[5%] text-3xl">⭐</span>
          </div>
        </div>

        <div className="pointer-events-none absolute -left-20 top-10 h-80 w-80 rounded-full bg-purple-600/20 blur-[100px]" />
        <div className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-amber-400/10 blur-[100px]" />

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          {/* LEFT */}
          <div className="relative z-10">
            <p className="mb-6 inline-block rounded-full border border-amber-400/30 bg-amber-400/10 px-5 py-2 text-xs font-bold tracking-[3px] text-amber-300">
              ✦ ASTROLOGY & LIFE GUIDANCE ✦
            </p>

            <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl">
              Bring Love,
              <span className="block bg-gradient-to-r from-amber-200 to-yellow-500 bg-clip-text text-transparent">
                Trust & Happiness
              </span>
              <span className="block text-white">Back In Your Life</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-gray-300 md:text-lg">
              Get personalized astrology consultation for love, marriage,
              career, kundli and life&apos;s important questions.
              Find clarity and guidance for your next step.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-gradient-to-r from-amber-300 to-yellow-500 px-8 py-4 text-center font-bold text-black shadow-lg shadow-amber-400/20 transition hover:-translate-y-1"
              >
                💬 Talk to Astrologer
              </a>
              <a
                href="#book"
                className="rounded-full border border-amber-400 px-8 py-4 text-center font-bold text-amber-300 transition hover:bg-amber-400 hover:text-black"
              >
                Book Consultation →
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-gray-300">
              <p>⭐ Personal Guidance</p>
              <p>🔒 Privacy Focused</p>
              <p>💬 Easy Consultation</p>
              <p>🗣️ Hindi & English</p>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative mx-auto flex aspect-square w-full max-w-[500px] items-center justify-center">
            <div className="absolute inset-10 rounded-full bg-purple-500/20 blur-[90px]" />

            <div className="absolute h-[95%] w-[95%] animate-[spin_28s_linear_infinite] rounded-full border border-purple-300/30">
              <div className="absolute -top-3 left-1/2 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full bg-orange-400 text-lg shadow-[0_0_20px_rgba(251,146,60,0.8)]">☀️</div>
              <div className="absolute right-[8%] top-[18%] text-2xl">🪐</div>
              <div className="absolute bottom-[12%] right-[12%] text-xl">🌍</div>
              <div className="absolute bottom-[8%] left-[25%] text-xl">🔴</div>
              <div className="absolute left-[5%] top-[45%] text-xl">🌕</div>
              <div className="absolute left-[20%] top-[10%] text-lg">⭐</div>
              <div className="absolute bottom-[30%] left-[5%] text-lg">✨</div>
              <div className="absolute right-[20%] top-[55%] text-lg">🟠</div>
              <div className="absolute bottom-[20%] right-[35%] text-lg">🔵</div>
            </div>

            <div className="absolute h-[78%] w-[78%] animate-[spin_18s_linear_infinite_reverse] rounded-full border border-amber-400/25">
              <div className="absolute -top-2 left-1/2 h-5 w-5 -translate-x-1/2 rounded-full bg-red-400 shadow-[0_0_18px_rgba(248,113,113,0.9)]" />
              <div className="absolute -bottom-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-blue-400 shadow-[0_0_18px_rgba(96,165,250,0.9)]" />
            </div>

            <img
              src="/zodiac-wheel.png"
              alt="AstroGuide Zodiac Wheel"
              className="relative z-10 aspect-square w-[65%] animate-[spin_45s_linear_infinite] rounded-full object-cover shadow-[0_0_45px_rgba(251,191,36,0.35)]"
            />

            <div className="absolute z-20 flex h-24 w-24 flex-col items-center justify-center rounded-full border-2 border-amber-300/80 bg-gradient-to-br from-[#49265c] to-[#10071b] shadow-[0_0_35px_rgba(251,191,36,0.5)] md:h-32 md:w-32">
              <span className="text-5xl text-amber-300">ॐ</span>
              <span className="mt-1 text-[9px] font-bold tracking-[2px] text-amber-200">ASTROGUIDE</span>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-[#150b20] px-6 py-20 md:px-14">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="font-semibold tracking-[4px] text-amber-400">✦ SIMPLE PROCESS ✦</p>
          <h2 className="mt-4 text-4xl font-bold md:text-5xl">Kaise Kaam Karta Hai?</h2>
        </div>
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className="relative rounded-2xl border border-amber-400/20 bg-[#21132e] p-8 text-center">
              <span className="absolute -top-4 left-1/2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-amber-400 text-sm font-extrabold text-black">
                {i + 1}
              </span>
              <div className="text-5xl">{s.icon}</div>
              <h3 className="mt-4 text-xl font-bold text-amber-300">{s.title}</h3>
              <p className="mt-3 leading-7 text-gray-400">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="px-6 py-24 md:px-14">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="font-semibold tracking-[4px] text-amber-400">✦ WHAT WE OFFER ✦</p>
          <h2 className="mt-4 text-4xl font-bold md:text-5xl">Our Astrology Services</h2>
          <p className="mt-5 text-gray-400">
            Love, relationship, marriage, kundli, career and other important life questions.
          </p>
        </div>

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-2xl border border-amber-400/20 bg-gradient-to-b from-[#281638] to-[#150b20] p-7 text-center transition duration-300 hover:-translate-y-2 hover:border-amber-400 hover:shadow-xl hover:shadow-amber-400/10"
            >
              <div className="text-5xl transition group-hover:scale-110">{service.icon}</div>
              <h3 className="mt-5 text-xl font-bold text-amber-300">{service.title}</h3>
              <p className="mt-4 min-h-16 leading-7 text-gray-400">{service.description}</p>
              <a
                href={wa(`Namaste, mujhe "${service.title}" ke baare mein consultation chahiye.`)}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-block font-bold text-amber-400 hover:text-yellow-200"
              >
                Know More →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-[#150b20] px-6 py-24 md:px-16">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-3 rounded-3xl border border-amber-400/30" />
            <img
              src="/about-astrologer.png"
              alt="Astrologer consulting a client"
              className="relative h-[430px] w-full rounded-3xl object-cover"
            />
            <div className="absolute bottom-6 left-6 rounded-xl border border-amber-400/30 bg-[#13091e]/90 px-6 py-4">
              <p className="font-bold text-amber-400">AstroGuide</p>
              <p className="text-sm text-gray-300">Your Journey. Your Questions.</p>
            </div>
          </div>

          <div>
            <p className="font-semibold tracking-[4px] text-amber-400">✦ ABOUT ASTROGUIDE ✦</p>
            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Guidance For Your
              <span className="block text-amber-400">Better Tomorrow</span>
            </h2>

            <p className="mt-7 leading-8 text-gray-300">
              Every question deserves attention and understanding.
              AstroGuide offers personalized astrology consultation
              for love, marriage, career and important life decisions.
            </p>
            <p className="mt-5 leading-8 text-gray-400">
              Connect with us conveniently and discuss the questions
              that matter most to you.
            </p>

            {/* ✏️ Yahan client ke REAL numbers daalein (jaise "10+ Years"), phir comment hatayein */}
            <div className="mt-8 grid grid-cols-3 gap-4 text-center">
              <div className="rounded-xl border border-amber-400/20 bg-[#1c1029] p-4">
                <p className="text-2xl font-extrabold text-amber-400">100%</p>
                <p className="mt-1 text-xs text-gray-400">Private</p>
              </div>
              <div className="rounded-xl border border-amber-400/20 bg-[#1c1029] p-4">
                <p className="text-2xl font-extrabold text-amber-400">हिंदी / EN</p>
                <p className="mt-1 text-xs text-gray-400">Languages</p>
              </div>
              <div className="rounded-xl border border-amber-400/20 bg-[#1c1029] p-4">
                <p className="text-2xl font-extrabold text-amber-400">Online</p>
                <p className="mt-1 text-xs text-gray-400">WhatsApp</p>
              </div>
            </div>

            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-block rounded-full bg-amber-400 px-8 py-4 font-bold text-black transition hover:bg-yellow-300"
            >
              Consult Now →
            </a>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="px-6 py-24 md:px-14">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="font-semibold tracking-[4px] text-amber-400">✦ THE ASTROGUIDE EXPERIENCE ✦</p>
          <h2 className="mt-4 text-4xl font-bold md:text-5xl">Why Choose Us?</h2>
          <p className="mt-4 text-gray-400">
            Personalized astrology guidance for love problems, relationships, marriage, career and more.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <div
              key={benefit}
              className="flex items-center gap-4 rounded-xl border border-amber-400/20 bg-[#1c1029] p-5 transition hover:-translate-y-1 hover:border-amber-400"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-400/10 font-bold text-amber-400">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="font-semibold text-gray-200">{benefit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS (sirf tab dikhega jab testimonials array mein real reviews hon) */}
      {testimonials.length > 0 && (
        <section className="bg-[#150b20] px-6 py-24 md:px-14">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="font-semibold tracking-[4px] text-amber-400">✦ CLIENT WORDS ✦</p>
            <h2 className="mt-4 text-4xl font-bold md:text-5xl">Clients Kya Kehte Hain</h2>
          </div>
          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-2xl border border-amber-400/20 bg-[#21132e] p-7">
                <p className="text-amber-400">★★★★★</p>
                <p className="mt-4 leading-7 text-gray-300">&ldquo;{t.text}&rdquo;</p>
                <p className="mt-5 font-bold text-amber-300">{t.name}</p>
                <p className="text-sm text-gray-500">{t.city}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* PACKAGES */}
      <section id="packages" className="bg-[#150b20] px-6 py-24 md:px-14">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="font-semibold tracking-[4px] text-amber-400">✦ OUR PLANS ✦</p>
          <h2 className="mt-4 text-4xl font-bold md:text-5xl">Consultation Packages</h2>
          <p className="mt-4 text-gray-400">Choose a consultation package that suits your needs.</p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-7 md:grid-cols-3">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`relative rounded-3xl border p-9 text-center transition duration-300 hover:-translate-y-2 hover:shadow-xl ${
                pkg.popular
                  ? "border-amber-400 bg-gradient-to-b from-[#3a214b] to-[#21102e] shadow-xl shadow-amber-400/10"
                  : "border-amber-400/20 bg-[#21132e]"
              }`}
            >
              {pkg.popular && (
                <p className="mb-5 inline-block rounded-full bg-amber-400 px-5 py-2 text-xs font-bold text-black">
                  ★ MOST POPULAR
                </p>
              )}
              <h3 className="text-xl font-bold">{pkg.name}</h3>
              <p className="my-8 text-5xl font-bold text-amber-400">{pkg.price}</p>
              <p className="text-gray-400">{pkg.details}</p>
              <a
                href={wa(`Namaste, mujhe ${pkg.name} (${pkg.price}) book karni hai.`)}
                target="_blank"
                rel="noreferrer"
                className="mt-9 block rounded-full bg-amber-400 py-4 font-bold text-black transition hover:bg-yellow-300"
              >
                Book Now →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* BOOKING FORM */}
      <section id="book" className="px-6 py-24 md:px-14">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="font-semibold tracking-[4px] text-amber-400">✦ BOOK YOUR SLOT ✦</p>
          <h2 className="mt-4 text-4xl font-bold md:text-5xl">Apni Details Bhejein</h2>
          <p className="mt-4 text-gray-400">Form bharein, details seedhe WhatsApp par pahunch jaayengi.</p>
        </div>
        <BookingForm />
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-[#150b20] px-6 py-24 md:px-14">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="font-semibold tracking-[4px] text-amber-400">✦ QUESTIONS ✦</p>
          <h2 className="mt-4 text-4xl font-bold md:text-5xl">Aksar Pooche Jaane Wale Sawaal</h2>
        </div>
        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map((item) => (
            <details
              key={item.q}
              className="group rounded-xl border border-amber-400/20 bg-[#21132e] p-5 open:border-amber-400"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-amber-300">
                {item.q}
                <span className="ml-4 text-xl transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 leading-7 text-gray-400">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="relative overflow-hidden bg-gradient-to-br from-[#39164e] to-[#090411] px-6 py-24 text-center"
      >
        <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full border border-amber-400/10" />
        <div className="absolute -bottom-20 -left-16 h-72 w-72 rounded-full border border-amber-400/10" />

        <div className="relative mx-auto max-w-3xl">
          <p className="font-semibold tracking-[4px] text-amber-400">✦ GET IN TOUCH ✦</p>
          <h2 className="mt-5 text-4xl font-bold md:text-5xl">
            Ready to Explore Your
            <span className="block text-amber-400">Cosmic Path?</span>
          </h2>
          <p className="mt-6 text-lg text-gray-300">
            Connect with us for a personal astrology consultation.
          </p>

          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            className="mt-9 inline-block rounded-full bg-gradient-to-r from-amber-300 to-yellow-500 px-10 py-5 text-lg font-bold text-black shadow-xl shadow-amber-400/20 transition hover:scale-105"
          >
            Chat on WhatsApp →
          </a>

          <p className="mt-6 text-sm text-gray-400">WhatsApp: +91 63780 53842</p>
          <p className="mt-2 text-sm text-gray-500">🕙 Consultation Time: 10 AM – 9 PM</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-amber-400/20 bg-[#08040e] px-6 py-12">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
          <div>
            <h2 className="text-2xl font-bold text-amber-400">ॐ AstroGuide</h2>
            <p className="mt-4 max-w-sm leading-7 text-gray-400">
              Your Journey. Your Questions. Personal Guidance.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-amber-300">Quick Links</h3>
            <div className="mt-4 flex flex-col gap-3 text-sm text-gray-400">
              <a href="#home" className="hover:text-amber-400">Home</a>
              <a href="#services" className="hover:text-amber-400">Services</a>
              <a href="#about" className="hover:text-amber-400">About</a>
              <a href="#packages" className="hover:text-amber-400">Packages</a>
              <a href="#faq" className="hover:text-amber-400">FAQ</a>
              <a href="#contact" className="hover:text-amber-400">Contact</a>
              <a href="/privacy-policy" className="hover:text-amber-400">Privacy Policy</a>
              <a href="/terms" className="hover:text-amber-400">Terms & Conditions</a>
              <a href="/disclaimer" className="hover:text-amber-400">Disclaimer</a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-amber-300">Contact Us</h3>
            <p className="mt-4 text-gray-400">WhatsApp: +91 63780 53842</p>
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-block font-bold text-amber-400 hover:text-yellow-200"
            >
              Chat With Us →
            </a>
          </div>
        </div>

        <p className="mx-auto mt-10 max-w-4xl text-center text-xs leading-6 text-gray-600">
          Disclaimer: Astrology guidance is based on beliefs and traditional
          knowledge, provided for guidance and informational purposes only.
          No result is guaranteed. It is not a substitute for medical, legal
          or financial advice.
        </p>

        <div className="mx-auto mt-6 max-w-7xl border-t border-white/10 pt-7 text-center text-xs text-gray-500">
          © 2026 AstroGuide. All Rights Reserved.
        </div>
      </footer>

      {/* FIXED CALL + WHATSAPP BUTTONS */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
        <a
          href={`tel:+${PHONE}`}
          aria-label="Call Now"
          title="Call Now"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-2xl text-white shadow-xl transition hover:scale-110"
        >
          ☎
        </a>
        <a
          href={whatsapp}
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp Chat"
          title="WhatsApp Chat"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-2xl text-white shadow-xl transition hover:scale-110"
        >
          ✆
        </a>
      </div>
    </main>
  );
}