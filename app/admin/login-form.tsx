'use client';

import { useActionState } from 'react';
import { login } from '@/app/actions/auth';
import { Truck } from 'lucide-react';

export default function LoginForm() {
    const [state, formAction, isPending] = useActionState(login, null);

    return (
        <div className="min-h-[80vh] flex items-center justify-center bg-gray-50">
            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
                <div className="text-center mb-8">
                    <Truck size={48} className="text-orange-500 mx-auto mb-4" />
                    <h1 className="text-2xl font-bold text-gray-800">Yönetici Girişi</h1>
                    <p className="text-gray-500">Lütfen giriş bilgilerinizi giriniz.</p>
                </div>

                <form action={formAction} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Kullanıcı Adı</label>
                        <input
                            name="username"
                            type="text"
                            required
                            className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Şifre</label>
                        <input
                            name="password"
                            type="password"
                            required
                            className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>

                    {state?.message && (
                        <div className="text-red-500 text-sm text-center bg-red-50 p-2 rounded">
                            {state.message}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={isPending}
                        className="w-full bg-blue-900 text-white py-2 rounded-md hover:bg-blue-800 transition-colors disabled:opacity-50"
                    >
                        {isPending ? 'Giriş Yapılıyor...' : 'Giriş Yap'}
                    </button>
                </form>
            </div>
        </div>
    );
}
