import { Phone } from 'lucide-react';
import { getSiteConfig } from '@/lib/config';

export default async function WhatsAppButton() {
    const config = await getSiteConfig();

    return (
        <a
            href={`https://wa.me/${config.whatsapp.replace(/[^0-9]/g, '')}`}
            target="_blank"
            rel="noreferrer"
            className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-all z-50 animate-bounce"
            aria-label="WhatsApp ile iletişime geçin"
        >
            <Phone size={28} fill="white" />
        </a>
    );
}
