import { motion } from 'motion/react';
import { Gavel, Heart, Building2, Briefcase, FileText, ClipboardCheck } from 'lucide-react';

const services = [
  {
    icon: <Heart size={32} />,
    title: 'Οικογενειακό Δίκαιο',
    areas: ['Διαζύγια', 'Επιμέλεια Τέκνων', 'Διατροφή', 'Ρύθμιση Σχέσεων']
  },
  {
    icon: <Building2 size={32} />,
    title: 'Αστικό Δίκαιο',
    areas: ['Ενοχικό', 'Εμπράγματο', 'Κληρονομικό', 'Μισθωτικές Διαφορές']
  },
  {
    icon: <Gavel size={32} />,
    title: 'Ποινικό Δίκαιο',
    areas: ['Υπεράσπιση', 'Παράσταση προς Υποστήριξη Κατηγορίας', 'Πλημμελήματα']
  },
  {
    icon: <Briefcase size={32} />,
    title: 'Εμπορικό Δίκαιο',
    areas: ['Εταιρείες', 'Συμβάσεις', 'Αξιόγραφα', 'Σήματα']
  },
  {
    icon: <FileText size={32} />,
    title: 'Εργατικό Δίκαιο',
    areas: ['Αποζημιώσεις', 'Συμβάσεις Εργασίας', 'Διεκδικήσεις']
  },
  {
    icon: <ClipboardCheck size={32} />,
    title: 'Διοικητικό Δίκαιο',
    areas: ['Προσφυγές', 'Αιτήσεις Ακυρώσεως', 'Φορολογικές Διαφορές']
  }
];

export default function LegalServices() {
  return (
    <section id="services" className="section-padding bg-[#fafafa]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl text-sage-dark mb-6"
          >
            Ολοκληρωμένη Νομική Υποστήριξη
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 max-w-2xl mx-auto text-lg"
          >
            Παρέχουμε αξιόπιστες νομικές υπηρεσίες σε ευρύ φάσμα δικαίου, 
            με έμφαση στην προστασία των συμφερόντων σας και την αποτελεσματική εκπροσώπηση.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-10 bg-white rounded-3xl border border-gray-100 hover:shadow-2xl hover:shadow-sage/10 transition-all duration-500 group"
            >
              <div className="w-16 h-16 bg-sage/5 rounded-2xl flex items-center justify-center text-sage mb-8 group-hover:bg-sage group-hover:text-white transition-all duration-500">
                {service.icon}
              </div>
              <h3 className="text-2xl text-sage-dark mb-6">{service.title}</h3>
              <ul className="space-y-3">
                {service.areas.map((area, idx) => (
                  <li key={idx} className="flex items-center space-x-2 text-gray-500 text-sm">
                    <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
