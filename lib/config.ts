import fs from 'fs/promises';
import path from 'path';

const configPath = path.join(process.cwd(), 'data/config.json');

export interface PageContent {
    title: string;
    description: string;
    image: string;
}

export interface SiteConfig {
    phone: string;
    whatsapp: string;
    email: string;
    address: string;
    facebook: string;
    instagram: string;
    home: {
        heroImage: string;
        processImage: string;
    };
    pages: {
        evdenEve: PageContent;
        sehirlerArasi: PageContent;
        kiralikAsansor: PageContent;
    };
}

export async function getSiteConfig(): Promise<SiteConfig> {
    try {
        const data = await fs.readFile(configPath, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Failed to read config file:', error);
        // Return default fallback if file fails
        return {
            phone: "0532 000 00 00",
            whatsapp: "#",
            email: "info@example.com",
            address: "İstanbul",
            facebook: "#",
            instagram: "#",
            home: {
                heroImage: '/images/family_moving.png',
                processImage: '/images/packing.png'
            },
            pages: {
                evdenEve: { title: "Evden Eve", description: "", image: "" },
                sehirlerArasi: { title: "Şehirler Arası", description: "", image: "" },
                kiralikAsansor: { title: "Kiralık Asansör", description: "", image: "" },
            }
        };
    }
}

export async function updateSiteConfig(newConfig: SiteConfig): Promise<void> {
    try {
        await fs.writeFile(configPath, JSON.stringify(newConfig, null, 2), 'utf-8');
    } catch (error) {
        console.error('Failed to write config file:', error);
        throw new Error('Failed to update settings');
    }
}
