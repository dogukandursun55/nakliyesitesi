import Image from 'next/image';
import { Check, Phone, ArrowRight } from 'lucide-react';
import { getSiteConfig } from '@/lib/config';
import { notFound } from 'next/navigation';
import Link from 'next/link';

// Slug to Title mapping - STILL HARDCODED BUT TEXT IS DYNAMIC
const services: Record<string, string> = {
    'ev-tasima-asansoru': 'Ev Taşıma Asansörü',
    'beyaz-esya-tasima-asansoru': 'Beyaz Eşya Taşıma Asansörü',
    'mobilya-tasima-asansoru': 'Mobilya Taşıma Asansörü',
    'insaat-malzeme-tasima-asansoru': 'İnşaat Malzeme Taşıma Asansörü',
    'cati-izolasyon-malzeme-tasima-asansoru': 'Çatı İzolasyon Malzeme Taşıma Asansörü',
    'cam-dograma-malzemeleri-tasima-asansoru': 'Cam Doğrama Malzemeleri Taşıma Asansörü',
};

export async function generateStaticParams() {
    return Object.keys(services).map((slug) => ({
        slug: slug,
    }));
}

export default async function KiralikAsansorPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const title = services[slug];
    const config = await getSiteConfig();
    const pageContent = config.pages.kiralikAsansor;

    if (!title) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Page Header */}
            <div className="bg-orange-500 text-white py-20">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-3xl md:text-5xl font-bold mb-4">{title}</h1>
                    <p className="text-xl text-orange-100">Yüksek Katlara Zahmetsiz ve Güvenli Erişim</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="md:col-span-2 space-y-8">
                    <div className="bg-white p-8 rounded-xl shadow-sm">
                        <div className="relative w-full h-[400px] mb-8 rounded-lg overflow-hidden">
                            <Image src={pageContent.image || "/images/elevator.png"} alt={title} fill className="object-cover" />
                        </div>

                        <h2 className="text-2xl font-bold text-gray-800 mb-4">{title} Hizmeti</h2>

                        {/* Dynamic Content */}
                        <div className="text-gray-600 mb-4 leading-relaxed whitespace-pre-line">
                            {pageContent.description}
                        </div>

                        <h3 className="text-xl font-bold text-gray-800 mt-8 mb-4">Avantajlarımız</h3>
                        <ul className="grid gap-3">
                            {[
                                "25. Kata Kadar Erişim",
                                "400kg Yük Taşıma Kapasitesi",
                                "Hızlı Kurulum ve Operasyon",
                                "İş Gücünden ve Zamandan Tasarruf",
                                "Eşya/Malzeme Hasar Riskini Önleme",
                                "Operatörlü Kiralama Hizmeti"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-gray-700">
                                    <div className="bg-orange-100 p-1 rounded-full text-orange-600">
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
                    <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-blue-900">
                        <h3 className="text-xl font-bold text-gray-800 mb-4">Hızlı İletişim</h3>
                        <p className="text-gray-600 mb-6">Kiralık asansör fiyatları ve müsaitlik durumu için arayın.</p>

                        <a href={`tel:${config.phone.replace(/\s/g, '')}`} className="flex items-center justify-center gap-2 w-full bg-blue-900 text-white py-4 rounded-lg hover:bg-blue-800 transition-colors font-bold mb-4">
                            <Phone size={20} />
                            {config.phone}
                        </a>

                        <a href={`https://wa.me/${config.whatsapp.replace(/[^0-9]/g, '')}`} className="flex items-center justify-center gap-2 w-full bg-green-500 text-white py-4 rounded-lg hover:bg-green-600 transition-colors font-bold">
                            WhatsApp'tan Yazın
                        </a>
                    </div>

                    {/* Other Services Links */}
                    <div className="bg-white p-6 rounded-xl shadow-sm">
                        <h3 className="font-bold text-gray-800 mb-4">Diğer Asansör Hizmetleri</h3>
                        <ul className="space-y-2">
                            {Object.entries(services).map(([key, label]) => (
                                key !== slug && (
                                    <li key={key}>
                                        <Link href={`/kiralik-asansor/${key}`} className="flex items-center justify-between text-gray-600 hover:text-orange-500 text-sm py-2 border-b border-gray-50 last:border-0">
                                            <span>{label}</span>
                                            <ArrowRight size={14} />
                                        </Link>
                                    </li>
                                )
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}
