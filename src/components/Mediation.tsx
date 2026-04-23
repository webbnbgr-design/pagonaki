import { motion } from 'motion/react';
import { Handshake, Clock, Euro, ShieldCheck, Scale } from 'lucide-react';

const features = [
  {
    icon: <Clock className="text-gold" size={24} />,
    title: 'Ταχύτητα',
    description: 'Επίλυση διαφορών σε λίγες ώρες ή ημέρες, αποφεύγοντας τις πολυετείς δικαστικές διαμάχες.'
  },
  {
    icon: <Euro className="text-gold" size={24} />,
    title: 'Οικονομία',
    description: 'Σημαντικά χαμηλότερο κόστος σε σχέση με τα δικαστικά έξοδα και τα παράβολα.'
  },
  {
    icon: <ShieldCheck className="text-gold" size={24} />,
    title: 'Εμπιστευτικότητα',
    description: 'Η διαδικασία είναι απόλυτα απόρρητη, προστατεύοντας τη φήμη και τα προσωπικά σας δεδομένα.'
  },
  {
    icon: <Scale className="text-gold" size={24} />,
    title: 'Εγκυρότητα',
    description: 'Το πρακτικό της συμφωνίας μπορεί να κατατεθεί στο Πρωτοδικείο και να αποτελεί τίτλο εκτελεστό.'
  }
];

export default function Mediation() {
  return (
    <section id="mediation" className="section-padding bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl text-sage-dark mb-8">
              Η Δύναμη της <span className="italic">Διαμεσολάβησης</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Η Διαμεσολάβηση είναι μια σύγχρονη εξωδικαστική διαδικασία όπου τα μέρη, 
              με τη βοήθεια του Διαμεσολαβητή, αναζητούν μια αμοιβαία αποδεκτή λύση. 
              Είναι πολιτισμένη, γρήγορη και νομικά ισχυρή.
            </p>
            
            <ul className="space-y-4 mb-10">
              <li className="flex items-start space-x-3">
                <div className="mt-1 bg-sage/10 p-1 rounded">
                  <Handshake size={18} className="text-sage" />
                </div>
                <span className="text-gray-700 font-medium">Αστικές, Εμπορικές και Οικογενειακές Υποθέσεις</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="mt-1 bg-sage/10 p-1 rounded">
                  <Handshake size={18} className="text-sage" />
                </div>
                <span className="text-gray-700 font-medium">Εξωδικαστική Επίλυση Χωρίς την Ένταση των Δικαστηρίων</span>
              </li>
            </ul>

            <div className="p-8 bg-sage rounded-2xl text-white shadow-xl shadow-sage/10">
              <h3 className="text-xl font-serif mb-3">Γιατί να την επιλέξετε;</h3>
              <p className="text-sage-light leading-relaxed">
                Στην Κόρινθο, προσφέρουμε εξειδικευμένες υπηρεσίες διαμεσολάβησης που 
                στόχο έχουν να φέρουν τη λύση πριν η διαφορά οδηγηθεί σε αδιέξοδο.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-8 border border-gray-100 rounded-2xl hover:border-sage/30 hover:shadow-lg transition-all duration-300 bg-[#fafafa]"
              >
                <div className="mb-4">{feature.icon}</div>
                <h4 className="text-xl font-serif text-sage-dark mb-3">{feature.title}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
