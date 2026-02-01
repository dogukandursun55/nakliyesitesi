'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function login(prevState: any, formData: FormData) {
    const password = formData.get('password');
    const username = formData.get('username');

    // Hardcoded credentials for simplicity as per plan
    if (username === 'admin' && password === 'nakliye2026') {
        (await cookies()).set('admin_session', 'true', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 60 * 60 * 24 * 7, // 1 week
            path: '/',
        });
        redirect('/admin/dashboard');
    }

    return { success: false, message: 'Hatalı kullanıcı adı veya şifre' };
}

export async function logout() {
    (await cookies()).delete('admin_session');
    redirect('/admin');
}
