/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Mediation from './components/Mediation';
import LegalServices from './components/LegalServices';
import Advantages from './components/Advantages';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        <Hero />
        <Mediation />
        <LegalServices />
        <Advantages />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
