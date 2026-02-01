'use client';

import { useActionState, useState } from 'react';
import { updateSettings } from '@/app/actions/settings';
import { SiteConfig } from '@/lib/config';
import { LayoutTemplate, Phone, Truck, Building2, Home } from 'lucide-react';

export default function SettingsForm({ initialConfig }: { initialConfig: SiteConfig }) {
    const [state, formAction, isPending] = useActionState(updateSettings, null);
    const [activeTab, setActiveTab] = useState('contact');

    return (
        <div>
            <div className="flex space-x-2 mb-6 border-b border-gray-200 pb-1 overflow-x-auto">
                <button
                    type="button"
                    onClick={() => setActiveTab('contact')}
                    className={`flex items-center gap-2 px-4 py-2 font-medium rounded-t-lg transition-colors ${activeTab === 'contact' ? 'bg-white border text-blue-600 border-b-white -mb-px' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    <Phone size={18} />
                    İletişim
                </button>
                <button
                    type="button"
                    onClick={() => setActiveTab('home')}
                    className={`flex items-center gap-2 px-4 py-2 font-medium rounded-t-lg transition-colors ${activeTab === 'home' ? 'bg-white border text-blue-600 border-b-white -mb-px' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    <Home size={18} />
                    Ana Sayfa
                </button>
                <button
                    type="button"
                    onClick={() => setActiveTab('evdeneve')}
                    className={`flex items-center gap-2 px-4 py-2 font-medium rounded-t-lg transition-colors ${activeTab === 'evdeneve' ? 'bg-white border text-blue-600 border-b-white -mb-px' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    <LayoutTemplate size={18} />
                    Evden Eve
                </button>
                <button
                    type="button"
                    onClick={() => setActiveTab('sehirler')}
                    className={`flex items-center gap-2 px-4 py-2 font-medium rounded-t-lg transition-colors ${activeTab === 'sehirler' ? 'bg-white border text-blue-600 border-b-white -mb-px' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    <Truck size={18} />
                    Şehirler Arası
                </button>
                <button
                    type="button"
                    onClick={() => setActiveTab('asansor')}
                    className={`flex items-center gap-2 px-4 py-2 font-medium rounded-t-lg transition-colors ${activeTab === 'asansor' ? 'bg-white border text-blue-600 border-b-white -mb-px' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    <Building2 size={18} />
                    Asansör
                </button>
            </div>

            <form action={formAction} className="bg-white p-6 rounded-b-xl rounded-tr-xl shadow-sm border border-gray-100 max-w-4xl">
                {/* Contact Tab */}
                <div className={activeTab === 'contact' ? 'block' : 'hidden'}>
                    <div className="grid gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Telefon Numarası</label>
                            <input
                                name="phone"
                                defaultValue={initialConfig.phone}
                                type="text"
                                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp Linki (905...)</label>
                            <input
                                name="whatsapp"
                                defaultValue={initialConfig.whatsapp}
                                type="text"
                                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">E-posta Adresi</label>
                            <input
                                name="email"
                                defaultValue={initialConfig.email}
                                type="email"
                                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Adres</label>
                            <textarea
                                name="address"
                                defaultValue={initialConfig.address}
                                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                                rows={3}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Facebook</label>
                                <input
                                    name="facebook"
                                    defaultValue={initialConfig.facebook}
                                    type="text"
                                    className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Instagram</label>
                                <input
                                    name="instagram"
                                    defaultValue={initialConfig.instagram}
                                    type="text"
                                    className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Home Tab */}
                <div className={activeTab === 'home' ? 'block' : 'hidden'}>
                    <div className="grid gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Ana Manşet (Hero) Görseli</label>
                            <input
                                name="home.heroImage"
                                defaultValue={initialConfig.home?.heroImage}
                                type="text"
                                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="https://... veya /images/..."
                            />
                            <p className="text-xs text-gray-500 mt-1">Aile görseli. URL yapıştırırsanız otomatik indirilir.</p>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Süreç (Nasıl Çalışıyoruz) Görseli</label>
                            <input
                                name="home.processImage"
                                defaultValue={initialConfig.home?.processImage}
                                type="text"
                                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="https://... veya /images/..."
                            />
                            <p className="text-xs text-gray-500 mt-1">Paketleme görseli.</p>
                        </div>
                    </div>
                </div>

                {/* Evden Eve Tab */}
                <div className={activeTab === 'evdeneve' ? 'block' : 'hidden'}>
                    <div className="grid gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Sayfa Başlığı</label>
                            <input
                                name="pages.evdenEve.title"
                                defaultValue={initialConfig.pages?.evdenEve?.title}
                                type="text"
                                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Görsel URL</label>
                            <input
                                name="pages.evdenEve.image"
                                defaultValue={initialConfig.pages?.evdenEve?.image}
                                type="text"
                                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Açıklama Metni</label>
                            <textarea
                                name="pages.evdenEve.description"
                                defaultValue={initialConfig.pages?.evdenEve?.description}
                                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none min-h-[200px]"
                            />
                        </div>
                    </div>
                </div>

                {/* Sehirler Arasi Tab */}
                <div className={activeTab === 'sehirler' ? 'block' : 'hidden'}>
                    <div className="grid gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Sayfa Başlığı</label>
                            <input
                                name="pages.sehirlerArasi.title"
                                defaultValue={initialConfig.pages?.sehirlerArasi?.title}
                                type="text"
                                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Görsel URL</label>
                            <input
                                name="pages.sehirlerArasi.image"
                                defaultValue={initialConfig.pages?.sehirlerArasi?.image}
                                type="text"
                                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Açıklama Metni</label>
                            <textarea
                                name="pages.sehirlerArasi.description"
                                defaultValue={initialConfig.pages?.sehirlerArasi?.description}
                                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none min-h-[200px]"
                            />
                        </div>
                    </div>
                </div>

                {/* Asansör Tab */}
                <div className={activeTab === 'asansor' ? 'block' : 'hidden'}>
                    <div className="grid gap-6">
                        <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-md mb-4 text-sm text-yellow-800">
                            Not: Bu ayarlar Asansör Hizmetleri sayfalarındaki genel metinleri etkiler. Başlıklar hizmet türüne göre otomatiktir.
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Genel Başlık Eki (Opsiyonel)</label>
                            <input
                                name="pages.kiralikAsansor.title"
                                defaultValue={initialConfig.pages?.kiralikAsansor?.title}
                                type="text"
                                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Görsel URL</label>
                            <input
                                name="pages.kiralikAsansor.image"
                                defaultValue={initialConfig.pages?.kiralikAsansor?.image}
                                type="text"
                                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Açıklama Metni</label>
                            <textarea
                                name="pages.kiralikAsansor.description"
                                defaultValue={initialConfig.pages?.kiralikAsansor?.description}
                                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none min-h-[200px]"
                            />
                        </div>
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-100">
                    {state?.success && (
                        <div className="mb-4 text-green-600 bg-green-50 p-3 rounded text-sm font-medium">
                            Ayarlar başarıyla kaydedildi!
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={isPending}
                        className="bg-orange-500 text-white px-6 py-2 rounded-md hover:bg-orange-600 transition-colors disabled:opacity-50 font-medium"
                    >
                        {isPending ? 'Kaydediliyor...' : 'Ayarları Kaydet'}
                    </button>
                </div>
            </form>
        </div>
    );
}
