import { motion } from 'motion/react';
import { Award, Target, Users, MapPin } from 'lucide-react';

const reasons = [
  {
    icon: <Award className="text-white" size={24} />,
    title: 'Πιστοποιημένη Κατάρτιση',
    description: 'Πιστοποιημένη Διαμεσολαβήτρια με εξειδικευμένη εκπαίδευση σε εναλλακτικές μεθόδους επίλυσης διαφορών.'
  },
  {
    icon: <Target className="text-white" size={24} />,
    title: 'Προσήλωση στη Λύση',
    description: 'Στρατηγική προσέγγιση που στοχεύει στην ουσιαστική επίλυση και όχι απλά στη δικαστική αντιπαράθεση.'
  },
  {
    icon: <Users className="text-white" size={24} />,
    title: 'Ανθρωποκεντρική Προσέγγιση',
    description: 'Κάθε υπόθεση αντιμετωπίζεται με τη δέουσα προσοχή, εχεμύθεια και σεβασμό στις ιδιαίτερες ανάγκες του πελάτη.'
  },
  {
    icon: <MapPin className="text-white" size={24} />,
    title: 'Τοπική Εμπειρία',
    description: 'Βαθιά γνώση της τοπικής πραγματικότητας στην Κόρινθο και πολύχρονη εμπειρία στα δικαστήρια της περιοχής.'
  }
];

export default function Advantages() {
  return (
    <section id="advantages" className="section-padding bg-sage-dark text-white relative overflow-hidden">
      {/* Abstract circles for design */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sage-light/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl mb-8 leading-tight">
              Γιατί να εμπιστευθείτε το <span className="text-gold italic">γραφείο μας</span>
            </h2>
            <p className="text-sage-light text-lg mb-10 leading-relaxed">
              Συνδυάζουμε τη νομική αρτιότητα με την ικανότητα της διαπραγμάτευσης. 
              Πιστεύουμε ότι η καλύτερη μάχη είναι αυτή που κερδίζεται χωρίς 
              δικαστική σύγκρουση, προστατεύοντας τον χρόνο, το χρήμα και την 
              ψυχική υγεία των εντολέων μας.
            </p>
            
            <div className="flex items-center space-x-6 p-6 border border-sage-light/20 rounded-2xl bg-white/5 backdrop-blur-sm">
              <div className="text-4xl font-serif text-gold font-bold">15+</div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider">Έτη Εμπειρίας</p>
                <p className="text-xs text-sage-light">Στον νομικό κλάδο και τη διαμεσολάβηση</p>
              </div>
            </div>
          </motion.div>

          <div className="space-y-8">
            {reasons.map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start space-x-6 group"
              >
                <div className="mt-1 w-12 h-12 rounded-xl bg-gold flex-shrink-0 flex items-center justify-center shadow-lg shadow-gold/20 group-hover:scale-110 transition-transform duration-300">
                  {reason.icon}
                </div>
                <div>
                  <h3 className="text-xl font-serif mb-2 text-white">{reason.title}</h3>
                  <p className="text-sage-light text-sm leading-relaxed">{reason.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
