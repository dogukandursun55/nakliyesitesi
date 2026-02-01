import Link from 'next/link';
import { Truck, Phone, Mail, MapPin } from 'lucide-react';
import { getSiteConfig } from '@/lib/config';

export default async function Footer() {
    const config = await getSiteConfig();
    const year = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 text-gray-300 py-12">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">

                {/* Brand */}
                <div>
                    <div className="flex items-center gap-2 text-white font-bold text-2xl mb-4">
                        <Truck size={28} className="text-orange-500" />
                        <span>Mutlu<span className="text-orange-500">Nakliyat</span></span>
                    </div>
                    <p className="text-sm text-gray-400 leading-relaxed">
                        Profesyonel taşımacılık hizmetleri ile eşyalarınızı güvenle yeni adresinize ulaştırıyoruz.
                        Sigortalı, asansörlü ve marangozlu taşımacılık.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-white font-semibold text-lg mb-4">Hızlı Erişim</h3>
                    <ul className="space-y-2">
                        <li><Link href="/" className="hover:text-orange-500">Ana Sayfa</Link></li>
                        <li><Link href="/#services" className="hover:text-orange-500">Hizmetlerimiz</Link></li>
                        <li><Link href="/contact" className="hover:text-orange-500">İletişim</Link></li>
                        <li><Link href="/admin" className="hover:text-orange-500 text-sm">Yönetici Girişi</Link></li>
                    </ul>
                </div>

                {/* Contact info */}
                <div>
                    <h3 className="text-white font-semibold text-lg mb-4">İletişim</h3>
                    <ul className="space-y-4">
                        <li className="flex items-center gap-3">
                            <Phone className="text-orange-500" size={20} />
                            <a href={`tel:${config.phone.replace(/\s/g, '')}`} className="hover:text-white">{config.phone}</a>
                        </li>
                        <li className="flex items-center gap-3">
                            <Mail className="text-orange-500" size={20} />
                            <a href={`mailto:${config.email}`} className="hover:text-white">{config.email}</a>
                        </li>
                        <li className="flex items-start gap-3">
                            <MapPin className="text-orange-500" size={20} />
                            <span>{config.address}</span>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-500">
                &copy; {year} Tüm Hakları Saklıdır.
            </div>
        </footer>
    );
}
