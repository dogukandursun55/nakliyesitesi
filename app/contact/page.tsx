import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { getSiteConfig } from '@/lib/config';

export default async function ContactPage() {
    const config = await getSiteConfig();

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Page Header */}
            <div className="bg-blue-900 text-white py-20">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">İletişim</h1>
                    <p className="text-xl text-blue-200">7/24 Bize Ulaşabilirsiniz</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 mt-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                    {/* Contact Info */}
                    <div className="bg-white p-8 rounded-xl shadow-sm h-fit">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">İletişim Bilgileri</h2>
                        <p className="text-gray-600 mb-8">
                            Her türlü taşıma ihtiyacınız için bize aşağıdaki kanallardan ulaşabilirsiniz.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="bg-orange-100 p-3 rounded-lg text-orange-500 shrink-0">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">Telefon</h3>
                                    <a href={`tel:${config.phone.replace(/\s/g, '')}`} className="text-gray-600 hover:text-blue-600 transition-colors block mt-1 text-lg">
                                        {config.phone}
                                    </a>
                                    <p className="text-sm text-gray-400 mt-1">7 Gün 24 Saat Açık</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-green-100 p-3 rounded-lg text-green-600 shrink-0">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">WhatsApp</h3>
                                    <a href={`https://wa.me/${config.whatsapp.replace(/[^0-9]/g, '')}`} className="text-gray-600 hover:text-green-600 transition-colors block mt-1 text-lg">
                                        WhatsApp'tan Mesaj Gönder
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-orange-100 p-3 rounded-lg text-orange-500 shrink-0">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">E-Posta</h3>
                                    <a href={`mailto:${config.email}`} className="text-gray-600 hover:text-blue-600 transition-colors block mt-1">
                                        {config.email}
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-orange-100 p-3 rounded-lg text-orange-500 shrink-0">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">Adres</h3>
                                    <p className="text-gray-600 mt-1">
                                        {config.address}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-orange-100 p-3 rounded-lg text-orange-500 shrink-0">
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">Çalışma Saatleri</h3>
                                    <p className="text-gray-600 mt-1">Pazartesi - Pazar: 08:00 - 22:00</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Google Maps Component */}
                    <div className="bg-white p-2 rounded-xl shadow-lg h-[500px] w-full">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d192697.88850553194!2d28.872096362846914!3d41.00546324294628!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14caa7040068086b%3A0xe1ccfe98bc01b0d0!2zw4dzdGFuYnVs!5e0!3m2!1str!2str!4v1706822400000!5m2!1str!2str"
                            width="100%"
                            height="100%"
                            style={{ border: 0, borderRadius: '0.75rem' }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>
                </div>
            </div>
        </div>
    );
}
