import { motion } from 'motion/react';
import { Phone } from 'lucide-react';

export default function Navigation() {
  const navItems = [
    { name: 'Αρχική', href: '#home' },
    { name: 'Διαμεσολάβηση', href: '#mediation' },
    { name: 'Νομικές Υπηρεσίες', href: '#services' },
    { name: 'Πλεονεκτήματα', href: '#advantages' },
    { name: 'Επικοινωνία', href: '#contact' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 glass"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="font-serif text-xl font-semibold tracking-wide text-sage-dark uppercase">
            Ζωή Η. Παγωνάκη
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-gold font-medium -mt-1">
            Δικηγόρος • Διαμεσολαβήτρια
          </span>
        </div>

        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <a 
              key={item.name} 
              href={item.href}
              className="text-sm font-medium text-gray-600 hover:text-sage transition-colors duration-200"
            >
              {item.name}
            </a>
          ))}
          <a 
            href="tel:2741080202" 
            className="flex items-center space-x-2 bg-sage hover:bg-sage-dark text-white px-5 py-2 rounded-full transition-all duration-300 text-sm font-medium"
          >
            <Phone size={16} />
            <span>2741080202</span>
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
