import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WA_TALK } from '../../config/site';

const WhatsAppFloat = () => (
    <a
        href={WA_TALK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Talk to us on WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-5 py-3 rounded-full bg-[#8ba888] text-black font-bold uppercase tracking-widest text-xs shadow-2xl hover:bg-[#0a0a0a] hover:text-white transition-colors"
    >
        <MessageCircle size={18} />
        Talk to us
    </a>
);

export default WhatsAppFloat;
