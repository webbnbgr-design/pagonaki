import { motion } from 'motion/react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#fafafa] pt-16 pb-8 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div className="mb-8 md:mb-0 text-center md:text-left">
            <h3 className="font-serif text-2xl font-semibold text-sage-dark uppercase tracking-tight">
              Ζωή Η. Παγωνάκη
            </h3>
            <p className="text-xs uppercase tracking-[0.25em] text-gold font-bold mt-1">
              Δικηγόρος • Διαμεσολαβήτρια
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8">
            <a href="#home" className="text-sm text-gray-500 hover:text-sage font-medium">Αρχική</a>
            <a href="#mediation" className="text-sm text-gray-500 hover:text-sage font-medium">Διαμεσολάβηση</a>
            <a href="#services" className="text-sm text-gray-500 hover:text-sage font-medium">Υπηρεσίες</a>
            <a href="#advantages" className="text-sm text-gray-500 hover:text-sage font-medium">Πλεονεκτήματα</a>
            <a href="#contact" className="text-sm text-gray-500 hover:text-sage font-medium">Επικοινωνία</a>
          </div>
        </div>

        <div className="h-px w-full bg-gray-200 mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest text-gray-400 font-medium">
          <p>© {currentYear} Ζωή Η. Παγωνάκη. All Rights Reserved.</p>
          <p className="mt-4 md:mt-0">Κόρινθος, Ελλάδα</p>
        </div>
      </div>
    </footer>
  );
}
