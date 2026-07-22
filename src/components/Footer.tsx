import React, { useState } from 'react';
import { DocModal } from './DocModal';

export const Footer: React.FC = () => {
  const [docType, setDocType] = useState<'docs' | 'privacy' | 'terms' | null>(null);

  return (
    <footer className="border-t border-[#223052] bg-[#05080F] py-12">
      <div className="max-w-[1040px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <div className="font-headline font-bold text-white text-base tracking-tight mb-1">
            //YODAHE_TSEGAYE
          </div>
          <div className="font-mono-tech text-xs text-[#8A96AB]">
            © {new Date().getFullYear()} //AUTOMATA_SYS. ALL_RIGHTS_RESERVED.
          </div>
        </div>

        <div className="flex flex-wrap gap-6 font-mono-tech text-xs text-[#8A96AB]">
          <button
            onClick={() => setDocType('docs')}
            className="hover:text-[#00ff9d] transition-colors cursor-pointer"
          >
            Documentation_Protocol
          </button>
          <button
            onClick={() => setDocType('privacy')}
            className="hover:text-[#00ff9d] transition-colors cursor-pointer"
          >
            Privacy_Protocol
          </button>
          <button
            onClick={() => setDocType('terms')}
            className="hover:text-[#00ff9d] transition-colors cursor-pointer"
          >
            Terms_Of_Service
          </button>
        </div>
      </div>

      {docType && <DocModal type={docType} onClose={() => setDocType(null)} />}
    </footer>
  );
};
