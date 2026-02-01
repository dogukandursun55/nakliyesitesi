import { getSiteConfig } from '@/lib/config';
import SettingsForm from './settings-form';
import { logout } from '@/app/actions/auth';
import { LogOut } from 'lucide-react';

export default async function DashboardPage() {
    const config = await getSiteConfig();

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                    <h1 className="text-xl font-bold text-gray-800">Yönetim Paneli</h1>
                    <form action={logout}>
                        <button className="flex items-center gap-2 text-red-600 hover:bg-red-50 px-3 py-2 rounded-md transition-colors text-sm font-medium">
                            <LogOut size={16} />
                            Çıkış Yap
                        </button>
                    </form>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Site Ayarları</h2>
                    <p className="text-gray-500">İletişim bilgilerini buradan güncelleyebilirsiniz.</p>
                </div>

                <SettingsForm initialConfig={config} />
            </div>
        </div>
    );
}
