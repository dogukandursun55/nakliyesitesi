import Image from 'next/image';
import { Shield, Clock, Award, Users, ThumbsUp, Truck } from 'lucide-react';

export default function WhyUsPage() {
    return (
        <div className="min-h-screen bg-white pb-20">
            {/* Page Header */}
            <div className="bg-blue-900 text-white py-20">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Neden Mutlu Nakliyat?</h1>
                    <p className="text-xl text-blue-200">Yılların Tecrübesi, Binlerce Mutlu Müşteri</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 mt-12">
                {/* Intro Section */}
                <div className="flex flex-col md:flex-row items-center gap-12 mb-20">
                    <div className="md:w-1/2 relative h-[400px] w-full rounded-2xl overflow-hidden shadow-xl">
                        <Image src="/images/team.png" alt="Mutlu Nakliyat Ekibi" fill className="object-cover" />
                    </div>
                    <div className="md:w-1/2">
                        <h2 className="text-3xl font-bold text-gray-800 mb-6">Bizim İçin Her Taşıma, Yeni Bir Başlangıçtır</h2>
                        <p className="text-gray-600 mb-4 leading-relaxed">
                            Mutlu Nakliyat olarak 20 yılı aşkın süredir sektörde hizmet veriyoruz. Kurulduğumuz günden bu yana tek amacımız var: Müşterilerimizin taşınma sürecini stresli bir zorunluluk olmaktan çıkarıp, keyifli bir anıya dönüştürmek.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            Eşyalarınızın maddi ve manevi değerinin farkındayız. Bu yüzden her bir parçayı kendi eşyamız gibi özenle paketliyor, taşıyor ve yerleştiriyoruz.
                        </p>
                    </div>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                    <div className="bg-gray-50 p-8 rounded-xl text-center hover:bg-white hover:shadow-lg transition-all border border-gray-100">
                        <div className="w-16 h-16 bg-orange-100 text-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Shield size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-3">Tam Kapsamlı Sigorta</h3>
                        <p className="text-gray-600">Olası tüm risklere karşı eşyalarınız Allianz Sigorta güvencesi altındadır.</p>
                    </div>

                    <div className="bg-gray-50 p-8 rounded-xl text-center hover:bg-white hover:shadow-lg transition-all border border-gray-100">
                        <div className="w-16 h-16 bg-blue-100 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Users size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-3">Uzman Kadro</h3>
                        <p className="text-gray-600">Taşıma personelimiz düzenli eğitimlerden geçen, sertifikalı profesyonellerden oluşur.</p>
                    </div>

                    <div className="bg-gray-50 p-8 rounded-xl text-center hover:bg-white hover:shadow-lg transition-all border border-gray-100">
                        <div className="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Award size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-3">%100 Müşteri Memnuniyeti</h3>
                        <p className="text-gray-600">Binlerce başarılı operasyon ve mutlu müşteri referansı ile gurur duyuyoruz.</p>
                    </div>
                    <div className="bg-gray-50 p-8 rounded-xl text-center hover:bg-white hover:shadow-lg transition-all border border-gray-100">
                        <div className="w-16 h-16 bg-purple-100 text-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Truck size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-3">Geniş Araç Filosu</h3>
                        <p className="text-gray-600">Her boyutta eşya için uygun, bakımlı ve kapalı kasa araç filosu.</p>
                    </div>
                    <div className="bg-gray-50 p-8 rounded-xl text-center hover:bg-white hover:shadow-lg transition-all border border-gray-100">
                        <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Clock size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-3">Zamanında Teslimat</h3>
                        <p className="text-gray-600">Planlanan saatte başlar, söz verdiğimiz saatte teslim ederiz.</p>
                    </div>
                    <div className="bg-gray-50 p-8 rounded-xl text-center hover:bg-white hover:shadow-lg transition-all border border-gray-100">
                        <div className="w-16 h-16 bg-yellow-100 text-yellow-500 rounded-full flex items-center justify-center mx-auto mb-6">
                            <ThumbsUp size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-3">Uygun Fiyat</h3>
                        <p className="text-gray-600">Kaliteli hizmeti, bütçenizi zorlamayacak en uygun fiyatlarla sunuyoruz.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
