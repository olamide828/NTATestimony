import { useEffect } from "react";
import PublicLayout from "../components/layout/PublicLayout";
import AOS from "aos";
import { HiCheckCircle } from "react-icons/hi";
import { Link } from "react-router-dom";

const pastors = [
  {
    name: "Pastor Samson Bamigbayan",
    title: "General Overseer",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=700&fit=crop&crop=face",
    bio: "With decades of faithful ministry, Pastor Samson Bamigbayan leads the New Testament Assembly Worldwide with a burning passion for souls and an uncompromising commitment to the Word of God. His visionary leadership continues to shape believers across Nigeria and beyond.",
  },
  {
    name: "Pastor Adeleke Adigun",
    title: "Parish Pastor",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&h=700&fit=crop&crop=face",
    bio: "Pastor Adeleke Adigun shepherds Testimony Parish with warmth, wisdom, and a deep hunger for revival. Under his leadership, the parish has grown into a thriving community of worshippers rooted in the Word and empowered by the Spirit.",
  },
  {
    name: "Pastor Yemi Aderintan",
    title: "Associate Parish Pastor",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=700&fit=crop&crop=face",
    bio: "Pastor Yemi Aderintan brings youthful energy and sound doctrine to his role as Associate Parish Pastor. He is passionate about discipleship, youth empowerment, and raising a generation that is unashamed of the gospel of Christ.",
  },
];

const deacons = [
  {
    name: "Deaconess Dabiri",
    title: "Deaconess",
    image:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Deacon Ekishola",
    title: "Deacon",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Deacon Ukpong",
    title: "Deacon",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
  },
];

export default function About() {
  useEffect(() => {
    AOS.init({ duration: 700, once: true });
    window.scrollTo(0, 0);
  }, []);

  return (
    <PublicLayout>
      {/* Hero */}
      <div className="page-hero bg-navy-950 pt-28 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-cross-pattern opacity-20" />
        <div className="absolute top-1/2 left-1/3 w-96 h-96 rounded-full bg-gold-500/5 blur-[100px] -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
        <div className="max-w-7xl mx-auto px-5 relative z-10">
          <p className="section-subtitle mb-3" data-aos="fade-up">
            Who We Are
          </p>
          <h1
            className="section-title max-w-2xl"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Our Story, Our Mission, Our Faith
          </h1>
          <span className="gold-line" data-aos="fade-up" data-aos-delay="150" />
        </div>
      </div>

      {/* Mission Section */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-7xl mx-auto px-5 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div data-aos="fade-right">
            <p className="section-subtitle mb-3">Our Purpose</p>
            <h2 className="section-title mb-4">More Than a Church</h2>
            <span className="gold-line" />
            <p className="font-body text-white/60 mt-6 mb-5 leading-relaxed">
              Testimony Parish is a vibrant assembly under the New Testament
              Assembly Worldwide family of churches. We exist to glorify God,
              preach the undiluted Word of God, and build a community where
              every believer grows in faith, character, and purpose.
            </p>
            <p className="font-body text-white/60 leading-relaxed mb-8">
              Our name is our declaration — every life touched by God's grace is
              a testimony. We celebrate salvation, healing, restoration, and
              breakthrough as the normal Christian experience.
            </p>
            <ul className="space-y-3">
              {[
                "Evangelism & Soul Winning",
                "Discipleship & Spiritual Growth",
                "Community Service & Outreach",
                "Family & Youth Empowerment",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 font-sans text-sm text-white/70"
                >
                  <HiCheckCircle
                    className="text-gold-400 flex-shrink-0"
                    size={18}
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div data-aos="fade-left" className="relative">
            <div className="aspect-square rounded-sm bg-gradient-to-br from-navy-800 to-navy-900 border border-white/10 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-cross-pattern opacity-40" />
              <div className="text-center relative z-10 p-10">
                <p className="font-display text-gold-400 text-6xl md:text-7xl italic mb-4">
                  "
                </p>
                <p className="font-body text-white/70 text-lg italic leading-relaxed">
                  And they overcame him by the blood of the Lamb and by the word
                  of their testimony.
                </p>
                <span className="gold-line mx-auto mt-4" />
                <p className="font-sans text-gold-400 text-xs tracking-widest uppercase mt-3">
                  Revelation 12:11
                </p>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 w-20 h-20 border-t-2 border-r-2 border-gold-500/30" />
            <div className="absolute -bottom-4 -left-4 w-20 h-20 border-b-2 border-l-2 border-gold-500/30" />
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-navy-900/60 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-5 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              label: "Our Vision",
              text: "To be a city set on a hill — a glorious expression of Christ's church in Lagos and beyond, impacting every sphere of society with Kingdom values.",
            },
            {
              label: "Our Mission",
              text: "To win souls, make disciples, build godly families, and transform communities through the power of the Holy Spirit and the Word of God.",
            },
            {
              label: "Our Values",
              text: "Integrity. Excellence. Love. Faith. Prayer. Community. We pursue these not as programs but as the fabric of who we are.",
            },
          ].map((item, i) => (
            <div
              key={item.label}
              data-aos="fade-up"
              data-aos-delay={i * 100}
              className="card-glass p-8 hover:border-gold-500/20 transition-all relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 w-0 h-0.5 bg-gold-500 group-hover:w-full transition-all duration-500" />
              <p className="section-subtitle mb-4">{item.label}</p>
              <p className="font-body text-white/60 leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Leadership ── */}
      <section className="py-24 bg-navy-950">
        <div className="max-w-7xl mx-auto px-5">
          {/* Heading */}
          <div className="text-center mb-16" data-aos="fade-up">
            <p className="section-subtitle mb-3">Servant Leaders</p>
            <h2 className="section-title">Our Leadership</h2>
            <span className="gold-line mx-auto" />
            <p className="font-body text-white/50 mt-6 max-w-2xl mx-auto leading-relaxed">
              Testimony Parish is blessed with men and women of God who lead not
              with title, but with sacrifice. Each leader carries a genuine
              burden for the house of God and the people within it.
            </p>
          </div>

          {/* Pastors — tall portrait cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-6">
            {pastors.map((p, i) => (
              <div
                key={p.name}
                data-aos="fade-up"
                data-aos-delay={i * 120}
                className="group relative"
              >
                {/* Portrait image */}
                <div
                  className="relative overflow-hidden rounded-sm mb-5"
                  style={{ aspectRatio: "3/4" }}
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Bottom gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent" />
                  {/* Corner accents */}
                  <div className="absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 border-gold-500/50 group-hover:border-gold-500 transition-colors duration-300" />
                  <div className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-gold-500/50 group-hover:border-gold-500 transition-colors duration-300" />
                  {/* Title badge */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block font-sans text-xs tracking-widest uppercase text-gold-400 border border-gold-500/30 bg-navy-950/80 backdrop-blur-sm px-3 py-1">
                      {p.title}
                    </span>
                  </div>
                </div>

                {/* Name & bio */}
                <h3 className="font-display text-white text-lg tracking-wide mb-2">
                  {p.name}
                </h3>
                <p className="font-body text-white/50 text-sm leading-relaxed">
                  {p.bio}
                </p>
              </div>
            ))}
          </div>

          {/* Closing note under pastors */}
          <p
            className="font-body text-white/30 text-sm text-center max-w-xl mx-auto mb-20 leading-relaxed"
            data-aos="fade-up"
          >
            Our pastoral team is committed to preaching the uncompromised Word,
            praying without ceasing, and being present in every season of our
            congregation's journey.
          </p>

          {/* Deacons divider */}
          <div className="flex items-center gap-4 mb-14" data-aos="fade-up">
            <div className="flex-1 h-px bg-white/10" />
            <p className="section-subtitle whitespace-nowrap">Parish Deacons</p>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          {/* Deacons — circular */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 max-w-3xl mx-auto">
            {deacons.map((d, i) => (
              <div
                key={d.name}
                data-aos="fade-up"
                data-aos-delay={i * 100}
                className="text-center group"
              >
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <div className="absolute -inset-1.5 rounded-full border border-gold-500/10 group-hover:border-gold-500/30 transition-colors duration-300" />
                  <div className="absolute inset-0 rounded-full border-2 border-gold-500/30 group-hover:border-gold-500 transition-colors duration-300" />
                  <img
                    src={d.image}
                    alt={d.name}
                    className="w-full h-full rounded-full object-cover object-top"
                  />
                  <div className="absolute inset-0 rounded-full bg-gold-500/0 group-hover:bg-gold-500/10 transition-colors duration-300" />
                </div>
                <h3 className="font-display text-white text-sm tracking-wide">
                  {d.name}
                </h3>
                <p className="font-sans text-gold-400 text-xs tracking-widest uppercase mt-1">
                  {d.title}
                </p>
              </div>
            ))}
          </div>

          {/* Closing paragraph */}
          <div
            className="mt-14 text-center max-w-2xl mx-auto"
            data-aos="fade-up"
          >
            <p className="font-body text-white/40 text-sm leading-relaxed">
              Our deacons serve as the backbone of this parish — faithful,
              selfless, and always available. They minister to the practical and
              spiritual needs of the congregation with humility and excellence,
              embodying the servant-heart of Christ.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-navy-900 border-t border-white/5">
        <div className="max-w-2xl mx-auto px-5 text-center" data-aos="fade-up">
          <h2 className="font-display text-white text-3xl mb-4">
            Come and See
          </h2>
          <p className="font-body text-white/50 mb-8">
            Join us for any of our services. You are welcome — just as you are.
          </p>
          <Link to="/contact" className="btn-gold">
            Get in Touch
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
