import Link from 'next/link';
import { Phone, Mail, Facebook, Instagram, Truck, Menu } from 'lucide-react';
import { getSiteConfig } from '@/lib/config';

export default async function Header() {
    const config = await getSiteConfig();

    return (
        <header className="w-full relative z-50">
            {/* Top Bar - Light and Clean */}
            <div className="w-full bg-slate-50 border-b border-gray-200 text-slate-600 py-2 text-sm font-medium">
                <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-2">
                    <div className="flex items-center gap-6">
                        <a href={`tel:${config.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 hover:text-orange-500 transition-colors">
                            <Phone size={15} className="text-orange-500" />
                            <span>{config.phone}</span>
                        </a>
                        <a href={`mailto:${config.email}`} className="flex items-center gap-2 hover:text-orange-500 transition-colors">
                            <Mail size={15} className="text-orange-500" />
                            <span>{config.email}</span>
                        </a>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="hidden md:inline text-green-600 flex items-center gap-1 text-xs">
                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                            7/24 Hizmet
                        </span>
                        <div className="h-4 w-px bg-gray-300 hidden md:block"></div>
                        <div className="flex items-center gap-3">
                            <a href={config.facebook} target="_blank" rel="noreferrer" className="hover:text-blue-600 transition-colors">
                                <Facebook size={16} />
                            </a>
                            <a href={config.instagram} target="_blank" rel="noreferrer" className="hover:text-pink-600 transition-colors">
                                <Instagram size={16} />
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Navbar - Premium Dark Blue Gradient */}
            <div className="w-full bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 shadow-xl text-white">
                <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 font-bold text-2xl group">
                        <div className="bg-white p-1.5 rounded-lg group-hover:rotate-3 transition-transform duration-300">
                            <Truck size={28} className="text-orange-600" />
                        </div>
                        <span className="text-white tracking-tight">Mutlu<span className="text-orange-400">Nakliyat</span></span>
                    </Link>

                    {/* Desktop Nav - White text with Orange Hover */}
                    <nav className="hidden md:flex items-center gap-8 font-medium text-sm lg:text-base">
                        <Link href="/" className="text-blue-100 hover:text-white hover:bg-white/10 px-3 py-2 rounded-lg transition-all">Ana Sayfa</Link>

                        <div className="relative group">
                            <Link href="#services" className="text-blue-100 hover:text-white group-hover:bg-white/10 px-3 py-2 rounded-lg transition-all flex items-center gap-1">
                                Hizmetlerimiz
                            </Link>
                            <div className="absolute top-full left-0 mt-2 w-64 bg-white shadow-2xl rounded-xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2 border-t-4 border-orange-500">
                                <Link href="/services/evden-eve-nakliyat" className="block px-4 py-4 text-gray-700 hover:bg-blue-50 hover:text-blue-700 border-b border-gray-50 flex items-center justify-between">
                                    <span>Evden Eve Nakliyat</span>
                                </Link>
                                <Link href="/services/sehirler-arasi-nakliyat" className="block px-4 py-4 text-gray-700 hover:bg-blue-50 hover:text-blue-700 flex items-center justify-between">
                                    <span>Şehirler Arası Nakliyat</span>
                                </Link>
                            </div>
                        </div>

                        <div className="relative group">
                            <button className="text-blue-100 hover:text-white group-hover:bg-white/10 px-3 py-2 rounded-lg transition-all cursor-pointer">Kiralık Asansör</button>
                            <div className="absolute top-full left-0 mt-2 w-80 bg-white shadow-2xl rounded-xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2 border-t-4 border-orange-500">
                                <div className="bg-gray-50 px-4 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">Asansör Seçenekleri</div>
                                <Link href="/kiralik-asansor/ev-tasima-asansoru" className="block px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 border-b border-gray-50">Ev Taşıma Asansörü</Link>
                                <Link href="/kiralik-asansor/beyaz-esya-tasima-asansoru" className="block px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 border-b border-gray-50">Beyaz Eşya Taşıma Asansörü</Link>
                                <Link href="/kiralik-asansor/mobilya-tasima-asansoru" className="block px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 border-b border-gray-50">Mobilya Taşıma Asansörü</Link>
                                <Link href="/kiralik-asansor/insaat-malzeme-tasima-asansoru" className="block px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 border-b border-gray-50">İnşaat Malzeme Taşıma Asansörü</Link>
                                <Link href="/kiralik-asansor/cati-izolasyon-malzeme-tasima-asansoru" className="block px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 border-b border-gray-50">Çatı İzolasyon Malzeme Taşıma Asansörü</Link>
                                <Link href="/kiralik-asansor/cam-dograma-malzemeleri-tasima-asansoru" className="block px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600">Cam Doğrama Malzemeleri Taşıma Asansörü</Link>
                            </div>
                        </div>

                        <Link href="/why-us" className="text-blue-100 hover:text-white hover:bg-white/10 px-3 py-2 rounded-lg transition-all">Neden Biz?</Link>
                        <Link href="/contact" className="text-blue-100 hover:text-white hover:bg-white/10 px-3 py-2 rounded-lg transition-all">İletişim</Link>
                    </nav>

                    {/* CTA Button - Contrast Orange */}
                    <div className="hidden md:block">
                        <a
                            href={`https://wa.me/${config.whatsapp.replace(/[^0-9]/g, '')}`}
                            className="bg-orange-500 hover:bg-orange-400 text-white px-6 py-3 rounded-full font-bold shadow-lg shadow-orange-900/20 hover:shadow-orange-500/40 transition-all transform hover:-translate-y-0.5"
                        >
                            Hemen Teklif Al
                        </a>
                    </div>

                    {/* Mobile Menu Icon */}
                    <button className="md:hidden text-white hover:text-orange-400 transition-colors">
                        <Menu size={32} />
                    </button>
                </div>
            </div>
        </header>
    );
}
