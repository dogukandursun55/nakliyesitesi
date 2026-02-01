import Link from 'next/link';
import Image from 'next/image';
import { Truck, Package, Shield, Clock, MapPin, Phone, CheckCircle, Star, ArrowRight, Users, Trophy, Quote } from 'lucide-react';
import { getSiteConfig } from '@/lib/config';

export default async function Home() {
  const config = await getSiteConfig();

  return (
    <div className="flex flex-col min-h-screen font-sans bg-white text-gray-800">

      {/* NEW HERO SECTION: Light Theme with Lifestyle Focus */}
      <section className="relative pt-10 pb-20 lg:pt-24 lg:pb-32 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 -z-10 w-2/3 h-full bg-orange-50/50 rounded-bl-[100px] hidden lg:block"></div>
        <div className="absolute bottom-0 left-0 -z-10 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50"></div>

        <div className="max-w-7xl mx-auto px-4 w-full grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-blue-100/50 border border-blue-200 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold">
              <Star size={16} className="text-orange-500 fill-orange-500" />
              <span>%100 Müşteri Memnuniyeti</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight">
              Yeni Evinize <br />
              <span className="text-blue-700 relative inline-block">
                Mutlulukla
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-orange-400 opacity-80" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
                </svg>
              </span> Taşının.
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
              Sadece eşya taşımıyoruz, yeni başlangıçlarınıza ortak oluyoruz.
              Profesyonel, sigortalı ve güler yüzlü hizmet.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href={`https://wa.me/${config.whatsapp.replace(/[^0-9]/g, '')}`}
                className="flex items-center justify-center gap-3 bg-blue-900 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-blue-800 transition-all hover:shadow-xl hover:shadow-blue-900/20 transform hover:-translate-y-1"
              >
                Fiyat Teklifi Al
                <ArrowRight size={20} />
              </a>
              <a
                href={`tel:${config.phone.replace(/\s/g, '')}`}
                className="flex items-center justify-center gap-3 bg-white border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-2xl font-bold text-lg hover:border-orange-500 hover:text-orange-600 transition-all"
              >
                <Phone size={20} />
                {config.phone}
              </a>
            </div>

            <div className="flex items-center gap-6 text-sm font-medium text-gray-500 pt-6">
              <div className="flex items-center gap-2">
                <CheckCircle size={18} className="text-green-500" />
                Sigortalı
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={18} className="text-green-500" />
                Asansörlü
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={18} className="text-green-500" />
                Ambalajlı
              </div>
            </div>
          </div>

          {/* Right: Image Content - DYNAMIC */}
          <div className="relative lg:h-[600px] h-[400px] w-full bg-gray-100 rounded-[3rem] overflow-hidden shadow-2xl rotate-1 hover:rotate-0 transition-all duration-500 border-8 border-white">
            <Image
              src={config.home?.heroImage || "/images/family_moving.png"}
              alt="Mutlu Aile"
              fill
              className="object-cover"
              priority
            />

            {/* Floating Badge */}
            <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl max-w-[200px]">
              <div className="flex -space-x-3 mb-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-bold text-gray-500">
                    <Users size={16} />
                  </div>
                ))}
              </div>
              <p className="font-bold text-slate-800 leading-tight">Binlerce Mutlu Aile</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section - Clean White Grid */}
      <section id="services" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-3">HİZMETLERİMİZ</h2>
            <h3 className="text-4xl font-black text-slate-900 mb-6">İhtiyacınıza Uygun Profesyonel Çözümler</h3>
            <p className="text-gray-500">Tüm taşıma süreçlerinizde uzman ekibimiz yanınızda.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Truck size={40} />,
                title: 'Evden Eve Nakliyat',
                desc: 'Eşyalarınızı kendi eşyamız gibi benimsiyor, ambalajlı ve sigortalı taşıyoruz.',
                link: '/services/evden-eve-nakliyat',
                color: 'blue'
              },
              {
                icon: <MapPin size={40} />,
                title: 'Şehirler Arası Nakliyat',
                desc: 'Türkiye\'nin 81 iline programlı, güvenli ve zamanında teslimat garantisi.',
                link: '/services/sehirler-arasi-nakliyat',
                color: 'orange'
              },
              {
                icon: <ArrowRight size={40} className="-rotate-45" />,
                title: 'Kiralık Asansör',
                desc: 'Yüksek katlar dert değil. Modüler asansör sistemimizle 25. kata kadar erişim.',
                link: '/kiralik-asansor/ev-tasima-asansoru',
                color: 'green'
              }
            ].map((service, i) => (
              <Link href={service.link} key={i} className="group relative bg-gray-50 rounded-3xl p-8 hover:bg-white border border-transparent hover:border-gray-100 hover:shadow-2xl transition-all duration-300">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-6 transition-transform group-hover:scale-110 duration-300 ${service.color === 'blue' ? 'bg-blue-600' : service.color === 'orange' ? 'bg-orange-500' : 'bg-slate-700'}`}>
                  {service.icon}
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h4>
                <p className="text-gray-600 mb-8 leading-relaxed">{service.desc}</p>
                <div className="flex items-center gap-2 font-bold text-slate-900 group-hover:gap-4 transition-all">
                  İncele <ArrowRight size={18} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Modern Stats Section - Dark for Contrast */}
      <section className="bg-slate-900 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {[
            { val: '20+', label: 'Yıllık Tecrübe' },
            { val: '8000+', label: 'Taşınan Ev' },
            { val: '81', label: 'Hizmet Verilen İl' },
            { val: '%100', label: 'Memnuniyet' },
          ].map((stat, i) => (
            <div key={i}>
              <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-200 mb-2">{stat.val}</div>
              <div className="text-slate-400 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works - With Illustration */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-20">
            <div className="md:w-1/2 relative">
              <div className="absolute inset-0 bg-blue-100 rounded-full scale-90 blur-3xl opacity-60"></div>
              {/* DYNAMIC IMAGE */}
              <Image src={config.home?.processImage || "/images/packing.png"} alt="Paketleme" width={600} height={400} className="relative z-10 rounded-3xl shadow-2xl rotate-2 hover:rotate-0 transition-all duration-500" />
            </div>
            <div className="md:w-1/2">
              <h2 className="text-orange-500 font-bold uppercase tracking-widest text-sm mb-4">SÜREÇ</h2>
              <h3 className="text-4xl font-black text-slate-900 mb-8">Nasıl Çalışıyoruz?</h3>
              <div className="space-y-8 pl-4 border-l-2 border-slate-100">
                {[
                  { title: 'Ücretsiz Ekspertiz', desc: 'Eşyalarınızı yerinde görüp en uygun fiyatı sunuyoruz.' },
                  { title: 'Profesyonel Paketleme', desc: 'Özel malzemelerle eşyalarınızı darbeye karşı koruyoruz.' },
                  { title: 'Güvenli Transfer', desc: 'Kapalı kasa araçlarla yeni adresinize ulaştırıyoruz.' },
                  { title: 'Montaj ve Teslimat', desc: 'Kurulumları yapıp size anahtar teslim sunuyoruz.' }
                ].map((step, i) => (
                  <div key={i} className="relative pl-8">
                    <div className="absolute -left-[21px] top-0 w-10 h-10 rounded-full bg-white border-4 border-blue-50 flex items-center justify-center font-bold text-blue-600 text-sm shadow-sm">
                      {i + 1}
                    </div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h4>
                    <p className="text-gray-500">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Quote */}
      <section className="py-20 bg-orange-500 relative">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <Quote size={64} className="mx-auto mb-8 opacity-30" />
          <p className="text-2xl md:text-4xl font-bold leading-tight mb-8">
            "Taşınma stresi yaşamadan, sanki sihirli bir değnek değmiş gibi yeni evimize geçtik. Ekip harikaydı!"
          </p>
          <div className="font-medium flex items-center justify-center gap-2 opacity-90">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">A</div>
            <span>Ahmet Yılmaz, İstanbul</span>
          </div>
        </div>
      </section>

    </div>
  );
}
