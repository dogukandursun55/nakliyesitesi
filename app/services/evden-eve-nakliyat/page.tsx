import Image from 'next/image';
import { Shield, Package, Truck, ArrowRight, Phone } from 'lucide-react';
import { getSiteConfig } from '@/lib/config';

export default async function EvdenEvePage() {
    const config = await getSiteConfig();
    const pageContent = config.pages.evdenEve;

    return (
        <div className="min-h-screen bg-white">
            {/* Modern Header */}
            <div className="relative h-[400px] bg-blue-900 overflow-hidden flex items-center">
                <div className="absolute inset-0">
                    {/* Use the dynamic image if available, else fallback */}
                    <Image src={pageContent.image || "/images/packing.png"} alt={pageContent.title} fill className="object-cover opacity-20" />
                </div>
                <div className="max-w-7xl mx-auto px-4 relative z-10 w-full">
                    <div className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded inline-block mb-4">HİZMETLERİMİZ</div>
                    <h1 className="text-5xl md:text-6xl font-black text-white mb-6 whitespace-pre-line">{pageContent.title}</h1>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Sidebar Navigation */}
                <div className="lg:col-span-4 space-y-8">
                    <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 sticky top-8">
                        <h3 className="text-xl font-bold text-gray-900 mb-6">Hızlı Menü</h3>
                        <ul className="space-y-3">
                            <li>
                                <a href="/services/sehirler-arasi-nakliyat" className="flex items-center justify-between p-3 rounded-lg bg-white shadow-sm hover:shadow-md transition-all text-gray-600 hover:text-orange-500">
                                    <span>Şehirler Arası Nakliyat</span>
                                    <ArrowRight size={16} />
                                </a>
                            </li>
                            <li>
                                <a href="/kiralik-asansor/ev-tasima-asansoru" className="flex items-center justify-between p-3 rounded-lg bg-white shadow-sm hover:shadow-md transition-all text-gray-600 hover:text-orange-500">
                                    <span>Kiralık Asansör</span>
                                    <ArrowRight size={16} />
                                </a>
                            </li>
                            <li>
                                <a href="/contact" className="flex items-center justify-between p-3 rounded-lg bg-blue-900 text-white shadow-md hover:bg-blue-800 transition-all">
                                    <span>İletişime Geç</span>
                                    <Phone size={16} />
                                </a>
                            </li>
                        </ul>

                        <div className="mt-8 pt-8 border-t border-gray-200">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="bg-green-100 p-3 rounded-full text-green-600">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">7/24 Destek</p>
                                    <p className="text-lg font-bold text-gray-900">{config.phone}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="lg:col-span-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">{pageContent.title} Hizmeti</h2>

                    {/* Dynamic Description - Handling newlines */}
                    <div className="text-lg text-gray-600 mb-8 leading-relaxed whitespace-pre-line">
                        {pageContent.description}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                        <div className="bg-blue-50 p-6 rounded-xl">
                            <Shield className="text-blue-600 mb-4" size={32} />
                            <h4 className="text-xl font-bold text-gray-900 mb-2">Tam Sigorta</h4>
                            <p className="text-gray-600 text-sm">Tüm eşyalarınız taşıma süreci boyunca Allianz Sigorta güvencesi altındadır.</p>
                        </div>
                        <div className="bg-orange-50 p-6 rounded-xl">
                            <Package className="text-orange-500 mb-4" size={32} />
                            <h4 className="text-xl font-bold text-gray-900 mb-2">Özel Ambalaj</h4>
                            <p className="text-gray-600 text-sm">Kırılacak eşyalarınız için havalı naylon ve özel koliler kullanıyoruz.</p>
                        </div>
                        <div className="bg-green-50 p-6 rounded-xl">
                            <Truck className="text-green-600 mb-4" size={32} />
                            <h4 className="text-xl font-bold text-gray-900 mb-2">Kapalı Kasa Araç</h4>
                            <p className="text-gray-600 text-sm">Her boyutta, temiz ve bakımlı araç filomuzla hizmet veriyoruz.</p>
                        </div>
                    </div>

                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Adım Adım Taşınma Süreci</h3>
                    <div className="space-y-4 mb-12">
                        {[
                            "Ekspertiz ve Planlama: Eşyalarınızı yerinde görüp plan yapıyoruz.",
                            "Demontaj: Mobilyalarınızı zarar vermeden söküyoruz.",
                            "Paketleme: Her parça eşyayı özenle ambalajlıyoruz.",
                            "Yükleme ve Taşıma: Asansör sistemimizle araca yüklüyoruz.",
                            "Montaj ve Yerleştirme: Yeni evinizde kurulumları yapıyoruz."
                        ].map((step, i) => (
                            <div key={i} className="flex gap-4 items-start">
                                <div className="min-w-[24px] h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-bold mt-1">
                                    {i + 1}
                                </div>
                                <p className="text-gray-700">{step}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
