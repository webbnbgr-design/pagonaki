import { motion } from 'motion/react';
import { Phone, MapPin, Smartphone, Clock } from 'lucide-react';

export default function Contact() {
  const contactDetails = [
    {
      icon: <MapPin className="text-sage" size={24} />,
      label: 'Διεύθυνση',
      value: 'Κολιάτσου 49-51 (1ος όροφος), Κόρινθος, Τ.Κ. 20131',
      link: 'https://maps.google.com/?q=Κολιάτσου+49-51+Κόρινθος'
    },
    {
      icon: <Phone className="text-sage" size={24} />,
      label: 'Σταθερό Τηλέφωνο',
      value: '27410 80202',
      link: 'tel:2741080202'
    },
    {
      icon: <Smartphone className="text-sage" size={24} />,
      label: 'Κινητό Τηλέφωνο',
      value: '6972 811110',
      link: 'tel:6972811110'
    },
    {
      icon: <Clock className="text-sage" size={24} />,
      label: 'Ωράριο Λειτουργίας',
      value: 'Δευτέρα - Παρασκευή: Κατόπιν Ραντεβού',
      link: null
    }
  ];

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl text-sage-dark mb-8">
              Επικοινωνήστε <span className="italic">Μαζί μας</span>
            </h2>
            <p className="text-lg text-gray-600 mb-12 leading-relaxed">
              Για οποιαδήποτε νομική συμβουλή ή για να ενημερωθείτε σχετικά με τη 
              διαδικασία της Διαμεσολάβησης, μη διστάσετε να επικοινωνήσετε μαζί μας. 
              Στόχος μας είναι η άμεση και αποτελεσματική εξυπηρέτησή σας.
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
              {contactDetails.map((detail, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="mb-4">{detail.icon}</div>
                  <h4 className="text-xs uppercase tracking-widest text-gold font-bold mb-1">{detail.label}</h4>
                  {detail.link ? (
                    <a 
                      href={detail.link} 
                      className="text-gray-800 font-medium hover:text-sage transition-colors duration-200"
                      target={detail.link.startsWith('http') ? '_blank' : undefined}
                      rel={detail.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                    >
                      {detail.value}
                    </a>
                  ) : (
                    <p className="text-gray-800 font-medium">{detail.value}</p>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden shadow-2xl shadow-sage/5 border border-gray-100 bg-[#fafafa] p-10 flex flex-col justify-center text-center"
          >
            <div className="w-20 h-20 bg-sage rounded-full flex items-center justify-center text-white mx-auto mb-8 shadow-lg shadow-sage/20">
              <Smartphone size={32} />
            </div>
            <h3 className="text-3xl text-sage-dark mb-6">Άμεση Επικοινωνία</h3>
            <p className="text-gray-600 mb-8 max-w-sm mx-auto">
              Καλέστε μας τώρα για να κλείσετε το ραντεβού σας και 
              να βρούμε μαζί την καλύτερη λύση για την περίπτωσή σας.
            </p>
            <div className="space-y-4">
              <a 
                href="tel:2741080202" 
                className="block w-full py-5 bg-white border-2 border-sage text-sage font-bold rounded-2xl hover:bg-sage hover:text-white transition-all duration-300 text-xl"
              >
                27410 80202
              </a>
              <a 
                href="tel:6972811110" 
                className="block w-full py-5 bg-sage text-white font-bold rounded-2xl shadow-xl shadow-sage/20 hover:bg-sage-dark transition-all duration-300 text-xl"
              >
                6972 811110
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
