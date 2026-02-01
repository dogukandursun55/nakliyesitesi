'use server';

import { updateSiteConfig, SiteConfig } from '@/lib/config';
import { revalidatePath } from 'next/cache';
import fs from 'fs/promises';
import path from 'path';

async function downloadImage(urlOrPath: string): Promise<string> {
    // If it's empty or already a local path (doesn't start with http), return as is
    if (!urlOrPath || !urlOrPath.startsWith('http')) {
        return urlOrPath;
    }

    try {
        console.log(`Downloading image from: ${urlOrPath}`);
        const response = await fetch(urlOrPath);
        if (!response.ok) throw new Error('Download failed');

        const arrayBuffer = await response.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        // Generate unique filename based on timestamp
        const timestamp = Date.now();
        // Try to guess extension or default to png
        const contentType = response.headers.get('content-type');
        let ext = 'png';
        if (contentType === 'image/jpeg') ext = 'jpg';
        else if (contentType === 'image/webp') ext = 'webp';

        const filename = `downloaded-${timestamp}.${ext}`;
        const publicPath = path.join(process.cwd(), 'public', 'images', filename);

        // Ensure directory exists
        await fs.mkdir(path.dirname(publicPath), { recursive: true });
        await fs.writeFile(publicPath, buffer);
        console.log(`Saved image to: ${publicPath}`);

        return `/images/${filename}`;
    } catch (error) {
        console.error('Failed to download image:', error);
        // Return original string on failure
        return urlOrPath;
    }
}

export async function updateSettings(prevState: any, formData: FormData) {
    // Parallel downloads might be faster
    const [
        heroImage,
        processImage,
        evdenEveImage,
        sehirlerArasiImage,
        kiralikAsansorImage
    ] = await Promise.all([
        downloadImage(formData.get('home.heroImage') as string),
        downloadImage(formData.get('home.processImage') as string),
        downloadImage(formData.get('pages.evdenEve.image') as string),
        downloadImage(formData.get('pages.sehirlerArasi.image') as string),
        downloadImage(formData.get('pages.kiralikAsansor.image') as string)
    ]);

    const newConfig: SiteConfig = {
        phone: formData.get('phone') as string,
        whatsapp: formData.get('whatsapp') as string,
        email: formData.get('email') as string,
        address: formData.get('address') as string,
        facebook: formData.get('facebook') as string,
        instagram: formData.get('instagram') as string,
        home: {
            heroImage: heroImage,
            processImage: processImage,
        },
        pages: {
            evdenEve: {
                title: formData.get('pages.evdenEve.title') as string,
                description: formData.get('pages.evdenEve.description') as string,
                image: evdenEveImage,
            },
            sehirlerArasi: {
                title: formData.get('pages.sehirlerArasi.title') as string,
                description: formData.get('pages.sehirlerArasi.description') as string,
                image: sehirlerArasiImage,
            },
            kiralikAsansor: {
                title: formData.get('pages.kiralikAsansor.title') as string,
                description: formData.get('pages.kiralikAsansor.description') as string,
                image: kiralikAsansorImage,
            }
        }
    };

    await updateSiteConfig(newConfig);
    revalidatePath('/', 'layout'); // Revalidate everything

    return { success: true, message: 'Ayarlar başarıyla güncellendi' };
}
