import Image from 'next/image';
import { Check, Phone, Map, Calendar, ArrowRight } from 'lucide-react';
import { getSiteConfig } from '@/lib/config';

export default async function SehirlerArasiPage() {
    const config = await getSiteConfig();
    const pageContent = config.pages.sehirlerArasi;

    return (
        <div className="min-h-screen bg-white">
            {/* Page Header */}
            <div className="relative h-[400px] bg-blue-900 overflow-hidden flex items-center">
                <div className="absolute inset-0">
                    <Image src={pageContent.image || "/images/intercity.png"} alt={pageContent.title} fill className="object-cover opacity-30" />
                </div>
                <div className="max-w-7xl mx-auto px-4 relative z-10 w-full text-center">
                    <h1 className="text-5xl md:text-6xl font-black text-white mb-6">{pageContent.title}</h1>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 pb-20">
                {/* Main Content */}
                <div className="md:col-span-2 space-y-8">
                    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">

                        <h2 className="text-3xl font-bold text-gray-800 mb-6">Şehirler Arası Nakliyat</h2>

                        {/* Dynamic Description */}
                        <div className="text-lg text-gray-600 mb-8 leading-relaxed whitespace-pre-line">
                            {pageContent.description}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8 mb-8">
                            <div className="bg-blue-50 p-4 rounded-lg flex gap-3 text-blue-800 font-medium">
                                <Map className="shrink-0" />
                                <span>81 İle Hizmet</span>
                            </div>
                            <div className="bg-blue-50 p-4 rounded-lg flex gap-3 text-blue-800 font-medium">
                                <Calendar className="shrink-0" />
                                <span>Planlı ve Zamanında</span>
                            </div>
                        </div>

                        <h3 className="text-xl font-bold text-gray-800 mb-4">Neden Şehirler Arasında Bizi Seçmelisiniz?</h3>
                        <ul className="grid gap-3">
                            {[
                                "Geniş ve Bakımlı Araç Filosu",
                                "Yol Sigortası Güvencesi",
                                "Sözleşmeli Taşımacılık",
                                "Sabit Fiyat Garantisi",
                                "Yedek Parça ve Malzeme Desteği",
                                "7/24 Yol Yardım ve Destek"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-gray-700">
                                    <div className="bg-green-100 p-1 rounded-full text-green-600">
                                        <Check size={16} />
                                    </div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-orange-500">
                        <h3 className="text-xl font-bold text-gray-800 mb-4">Bize Ulaşın</h3>
                        <p className="text-gray-600 mb-6">Şehirler arası nakliyat fiyatları için bizi arayın.</p>

                        <a href={`tel:${config.phone.replace(/\s/g, '')}`} className="flex items-center justify-center gap-2 w-full bg-blue-900 text-white py-4 rounded-lg hover:bg-blue-800 transition-colors font-bold mb-4">
                            <Phone size={20} />
                            {config.phone}
                        </a>

                        <a href={`https://wa.me/${config.whatsapp.replace(/[^0-9]/g, '')}`} className="flex items-center justify-center gap-2 w-full bg-green-500 text-white py-4 rounded-lg hover:bg-green-600 transition-colors font-bold">
                            WhatsApp'tan Yazın
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
