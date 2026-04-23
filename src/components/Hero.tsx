import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#fafafa]">
      {/* Decorative background element */}
      <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-sage/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-gold/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sage/10 text-sage-dark text-xs font-semibold uppercase tracking-wider mb-6">
            <ShieldCheck size={14} />
            <span>Πιστοποιημένη Διαμεσολαβήτρια</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-sage-dark leading-[1.1] mb-6 text-balance">
            Ζωή Η. Παγωνάκη: <br />
            <span className="text-gray-900">Σύγχρονη Νομική Εκπροσώπηση</span>
          </h1>
          
          <p className="text-lg text-gray-600 mb-10 max-w-lg leading-relaxed">
            Εστιάζουμε στην εξεύρεση βιώσιμων και πολιτισμένων λύσεων, 
            συνδυάζοντας την κλασική δικηγορία με τις πιο σύγχρονες μεθόδους 
            επιλυσης διαφορών στην Κόρινθο.
          </p>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#mediation"
              className="px-8 py-4 bg-sage text-white rounded-full font-medium flex items-center justify-center space-x-2 shadow-lg shadow-sage/20 hover:bg-sage-dark transition-all duration-300"
            >
              <span>Διαμεσολάβηση</span>
              <ArrowRight size={18} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#contact"
              className="px-8 py-4 border border-gray-200 text-gray-700 rounded-full font-medium flex items-center justify-center hover:bg-gray-50 transition-all duration-300"
            >
              Επικοινωνήστε Μαζί μας
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden md:block"
        >
          <div className="aspect-[4/5] bg-sage/10 rounded-2xl overflow-hidden relative border border-sage/20">
             {/* Abstract legal representation using geometric shapes since user doesn't want many photos */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-48 h-48 border-2 border-gold/30 rounded-full animate-pulse" />
              <div className="absolute w-64 h-64 border border-sage/20 rounded-full rotate-45" />
              <div className="text-center p-12">
                <p className="font-serif text-3xl text-sage tracking-widest uppercase mb-4">Εμπιστοσύνη</p>
                <div className="h-px w-24 bg-gold mx-auto mb-4" />
                <p className="font-serif text-3xl text-sage/60 tracking-widest uppercase">Δικαιοσύνη</p>
              </div>
            </div>
            
            <div className="absolute bottom-8 left-8 right-8 glass p-6 rounded-xl">
              <p className="text-sm font-serif italic text-sage-dark mb-1">"Η ειρηνική επίλυση είναι η ανώτερη μορφή δικαιοσύνης."</p>
              <p className="text-[10px] uppercase tracking-wider text-gold font-bold">— Διαμεσολάβηση</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
