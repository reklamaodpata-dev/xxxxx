import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Truck, 
  CheckCircle2, 
  Users, 
  Settings, 
  ChevronRight, 
  Menu, 
  X,
  Calculator as CalcIcon,
  Globe,
  Share2,
  ThumbsUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Domov', href: '#home' },
    { name: 'O nás', href: '#about' },
    { name: 'Výroba Betónu', href: '#products' },
    { name: 'Doprava a čerpanie', href: '#transport' },
    { name: 'Kontakt', href: '#contact' },
  ];

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-white py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center">
          <img 
            src="https://lh3.googleusercontent.com/aida/ADBb0uj5GBfcmw7Rvrh7bAcRaip0X-rC0Svrzj78obitiv9LB278rz9PkYeD7iJ8ghFDXtKNo933oquQpljQPzqU0WFW9FrBqhxzsob5E9S_pJWVzVUNkQSjWXHq6aUAxlZTxT0sbPCbROu8CFfQa_f6qa0HYTuMMEDkuz_6PrAnBB8opVHsH8YNehDEN5wZbg0ZVd1qe3U06O40GyU7B0CB0OZFX7PPrb_PIhVIxwEnxJricoiCcq4hO4KOhi2uvdnFuZddC7_G8xKcSQ" 
            alt="K-BETON Logo" 
            className="h-12 sm:h-16 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-semibold text-gray-700 hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center space-x-4">
            <a href="tel:0911590062" className="flex items-center text-lg font-bold text-gray-900 hover:text-primary transition-colors italic">
              <Phone className="w-5 h-5 mr-2 text-primary fill-current" />
              0911 59 00 62
            </a>
            <a 
              href="#calculator" 
              className="bg-primary text-white px-6 py-2 rounded-md text-sm font-bold hover:bg-red-700 transition-colors shadow-lg"
            >
              Vypočítať cenu
            </a>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button className="lg:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="block text-base font-semibold text-gray-700"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a href="tel:0911590062" className="flex items-center text-lg font-bold text-gray-900 italic">
                <Phone className="w-5 h-5 mr-2 text-primary fill-current" />
                0911 59 00 62
              </a>
              <a 
                href="#calculator" 
                className="block w-full text-center bg-primary text-white px-6 py-3 rounded-md text-sm font-bold"
                onClick={() => setIsMenuOpen(false)}
              >
                Vypočítať cenu
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-[600px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ 
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuDQqDdvEGCLyxSBg7pRYdoYzhQzdTG-RPrnZqVB8E-MFLzlAoRZzdWwqskM-n3IUHoXD50OcOWXqUrQQMM3HRC_xR-xUHZDRm1flHmkY-yy3TiuCWFA64WLVrmFcIh_qdQO3reR3tKtNry4ncb8YT2vYbw1BRZFK1dB4PFgbAI048UL7dk52x02k8FLAT-TASWgkTcDm5p8o8Wz99M5MOcAkcm0a76Zl0rJeLGZEtF8su8JwUxHhqbBATC8atODBiqEkiWyyJL2hgNn')` 
        }}
      />
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-white text-4xl sm:text-6xl md:text-7xl font-black mb-6 leading-tight"
        >
          Kvalitný betón pre Vašu stavbu
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-white/90 text-lg sm:text-xl md:text-2xl font-medium mb-10 max-w-2xl mx-auto"
        >
          Výroba, predaj, dovoz a čerpanie betónu v Žiline, Terchovej a v okolí. Sme spoľahlivým partnerom pre malé aj veľké projekty.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#calculator" className="w-full sm:w-auto bg-primary text-white px-10 py-4 rounded-md text-lg font-bold hover:bg-red-700 transition-all shadow-xl">
            Vypočítať cenu
          </a>
          <a href="#products" className="w-full sm:w-auto bg-transparent border-2 border-white text-white px-10 py-4 rounded-md text-lg font-bold hover:bg-white hover:text-gray-900 transition-all">
            Naše produkty
          </a>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  const features = [
    { icon: <CheckCircle2 className="text-primary" />, text: 'Certifikovaná výroba' },
    { icon: <Truck className="text-primary" />, text: 'Rýchly dovoz' },
    { icon: <Settings className="text-primary" />, text: 'Moderná technika' },
    { icon: <Users className="text-primary" />, text: 'Tím expertov' },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-primary font-bold uppercase tracking-widest text-sm">Profesionáli v odbore</span>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mt-2 mb-8">O nás</h2>
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
              <p>
                Sme profesionálnym partnerom pre Vašu stavbu. Naša betonáreň sa nachádza pri Žiline vo Varíne, v areáli firmy Dolvap s.r.o. Disponujeme moderným strojovým parkom a garantujeme vysokú kvalitu certifikovaného betónu.
              </p>
              <p>
                Vďaka vlastnej doprave a moderným domiešavačom zabezpečujeme presné a včasné dodávky priamo na stavenisko. Naša priorita je kvalita, rýchlosť a spokojnosť zákazníka.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6 mt-10">
              {features.map((f, i) => (
                <div key={i} className="flex items-center space-x-3">
                  {f.icon}
                  <span className="font-bold text-gray-900">{f.text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://lh3.googleusercontent.com/aida/ADBb0ugLhvk-_7sCd-xLA7qoTt_1dGzGyVjNlWN0_i-_7I2ndoXZbmcimZGwKFAxNg3pUzpqiXEXpS35pgsbojZ0G8W-XF0FjHclt3A2gyIpcXKV9aAE4sYqQ2oAs6OiH-x9RZlCwN9qDlJW6Q8wqlT8xjVq4-0MvfP4a9APRI7XqD876xvTpu7AICKe2PeULWmyWTnuVXquTTvkfTLpWWTX-1GomQ0WWdCr0ch_3EVVHEYa8560bA1FEB6geHQqtS7VyftoIdr7lss1Bp8" 
                alt="Concrete Work" 
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-primary p-8 rounded-xl text-white shadow-xl hidden sm:block">
              <div className="text-4xl font-black">15+</div>
              <div className="font-bold">Rokov skúseností</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Products = () => {
  const products = [
    { title: 'Betón C16/20', desc: 'Ideálny pre základy rodinných domov, ploty a podkladové vrstvy.', price: 'Od 82 € / m³' },
    { title: 'Betón C20/25', desc: 'Konštrukčný betón pre stĺpy, preklady and nosné steny.', price: 'Od 86 € / m³' },
    { title: 'Betón C25/30', desc: 'Vysoko pevnostný betón pre náročné konštrukcie a stropy.', price: 'Od 90 € / m³' },
    { title: 'Čerpanie betónu - PUMI 24', desc: 'Profesionálne čerpanie betónu s domiešavačom a čerpadlom v jednom vozidle.', price: 'Od 80 € / hod' },
  ];

  return (
    <section id="products" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">Naše Produkty</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Ponúkame široký sortiment betónových zmesí a kameniva pre každú časť Vašej stavby.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((p, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-xl shadow-md border-b-4 border-primary"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <Settings className="text-primary w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{p.title}</h3>
              <p className="text-gray-500 text-sm mb-6 leading-relaxed">{p.desc}</p>
              <div className="text-primary font-bold text-lg">{p.price}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Transport = () => {
  const fleet = [
    '1 x špeciálny nákl. automobilov na podvozku TATRA T815 s nadstavbou AM369 - 5 m3',
    '1 x špeciálny nákl. automobil na podvozku Mercedes Benz s objemom 7m3',
    '1 x špeciálny nákl. automobil na podvozku Mercedes Benz s nadstavbou Putzmaisterr - betónpumpa s 24,5 metrovým ramenom a objemom 7 m3 (PUMI 24,5).',
    '1 x špeciálny nákl. automobilov na podvozku Man s nadstavbou Putzmaisterr - betónpumpa s 24 metrovým ramenom a objemom 7 m3 (PUMI 24).',
  ];

  return (
    <section id="transport" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <span className="text-primary font-bold uppercase tracking-widest text-sm">Logistika a technika</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2 mb-8">Doprava a čerpanie</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Naša firma prevádzkuje vlastné autodomiešavače s objemom nádrží na betón od 5 do 7 m3. V prípade potreby doplňujeme vlastný vozidlový park najímanými dopravnými prostriedkami.
            </p>
            <ul className="space-y-4">
              {fleet.map((item, i) => (
                <li key={i} className="flex items-start space-x-3">
                  <Truck className="text-primary w-6 h-6 mt-1 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="order-1 lg:order-2">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://lh3.googleusercontent.com/aida/ADBb0ujOm34K3ga8SePX2hS9Qf1R21IC6b9Y_g29ldfhNrs8d2IrFZI70OwMhqT0EKBELPAnHOT8aHSq5u2dWd5OevsxTQOZ7txzBYLVNmHHhPiRHSiC8Qj6Gxa1ycDeeUwmpeDqdXH9KzLXBSAk4kdEF19e0ZazOBnGVvd5yfrJE7OMIKBQoQhZm4OKKf3T8MIxp81vzAOBTj0XgVu3O0PJH3JZ8TAgx3gHi8ZViHwrwy0GTAjmsyYvVlul2S5kW4Ix92izDFAfP3NPNJE" 
                alt="Fleet" 
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Calculator = () => {
  const [concreteType, setConcreteType] = useState('82');
  const [amount, setAmount] = useState('10');
  const [distance, setDistance] = useState('0');
  const [pump, setPump] = useState('0');
  const [total, setTotal] = useState(0);

  const calculate = () => {
    const concretePrice = parseFloat(concreteType) * parseFloat(amount || '0');
    const transportPrice = 2.5 * parseFloat(distance || '0');
    const pumpPrice = parseFloat(pump);
    setTotal(concretePrice + transportPrice + pumpPrice);
  };

  useEffect(() => {
    calculate();
  }, [concreteType, amount, distance, pump]);

  return (
    <section id="calculator" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
          <div className="bg-primary px-8 py-8 text-white text-center">
            <h2 className="text-3xl font-black mb-2">Cenová kalkulačka</h2>
            <p className="font-medium opacity-90">Získajte okamžitý odhad ceny pre Vašu stavbu</p>
          </div>
          <div className="p-8 sm:p-12">
            <div className="grid sm:grid-cols-2 gap-8 mb-10">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Typ betónu</label>
                <select 
                  value={concreteType}
                  onChange={(e) => setConcreteType(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                >
                  <option value="82">Betón C16/20 (82 €/m³)</option>
                  <option value="86">Betón C20/25 (86 €/m³)</option>
                  <option value="90">Betón C25/30 (90 €/m³)</option>
                  <option value="95">Betón C30/37 (95 €/m³)</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Množstvo (m³)</label>
                <input 
                  type="number" 
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="napr. 10"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Vzdialenosť dopravy (km)</label>
                <div className="relative">
                  <input 
                    type="number" 
                    value={distance}
                    onChange={(e) => setDistance(e.target.value)}
                    placeholder="napr. 15"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                  />
                  <span className="absolute right-3 top-3 text-xs text-gray-400">(sadzba 2.50 €/km)</span>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Prenájom čerpadla</label>
                <select 
                  value={pump}
                  onChange={(e) => setPump(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                >
                  <option value="0">Žiadne</option>
                  <option value="80">Čerpadlo - PUMI 24 (80 €/hod)</option>
                </select>
              </div>
            </div>
            
            <button 
              onClick={calculate}
              className="w-full bg-gray-900 text-white py-4 rounded-lg font-bold text-lg hover:bg-black transition-colors mb-12"
            >
              Prepočítať
            </button>

            <div className="bg-primary/5 border-2 border-dashed border-primary rounded-2xl p-8 text-center">
              <span className="text-gray-500 font-bold uppercase tracking-widest text-xs">Predbežná cena</span>
              <div className="text-4xl sm:text-6xl font-black text-gray-900 mt-2">
                {total.toLocaleString('sk-SK', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €
                <span className="text-lg font-normal text-gray-400 ml-2">s DPH</span>
              </div>
              <p className="text-xs text-gray-400 mt-6 italic">
                * Cena je informatívna. Konečná cena závisí od presných špecifikácií a doplnkových služieb.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-black text-gray-900 mb-6">Kontaktujte nás</h2>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              Naši odborníci sú pripravení Vám poradiť s výberom správneho betónu a naplánovať logistiku Vašej stavby.
            </p>
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="bg-primary p-3 rounded-lg text-white">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">Telefón</div>
                  <div className="text-primary text-2xl font-black italic">0911 59 00 62</div>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-primary p-3 rounded-lg text-white">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">E-mail</div>
                  <div className="text-gray-600 text-lg">kbeton@centrum.sk</div>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-primary p-3 rounded-lg text-white">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">Adresa</div>
                  <div className="text-gray-600 space-y-1">
                    <p><span className="font-bold">Sídlo:</span> Labutia 219/3, 010 14 Žilina</p>
                    <p><span className="font-bold">Prevádzka:</span> areál DOLVAP s.r.o., Priemyselná ulica, 013 03 Varín</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="h-[450px] rounded-2xl overflow-hidden shadow-2xl border border-gray-100">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2603.959247169134!2d18.877840177341052!3d49.20131447138031!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47145970c649988b%3A0x7d8a666e96207f2!2sDOLVAP%2C%20s.r.o.!5e0!3m2!1ssk!2ssk!4v1715851456382!5m2!1ssk!2ssk" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <img 
            src="https://lh3.googleusercontent.com/aida/ADBb0uj5GBfcmw7Rvrh7bAcRaip0X-rC0Svrzj78obitiv9LB278rz9PkYeD7iJ8ghFDXtKNo933oquQpljQPzqU0WFW9FrBqhxzsob5E9S_pJWVzVUNkQSjWXHq6aUAxlZTxT0sbPCbROu8CFfQa_f6qa0HYTuMMEDkuz_6PrAnBB8opVHsH8YNehDEN5wZbg0ZVd1qe3U06O40GyU7B0CB0OZFX7PPrb_PIhVIxwEnxJricoiCcq4hO4KOhi2uvdnFuZddC7_G8xKcSQ" 
            alt="K-BETON Logo" 
            className="h-16 w-auto object-contain brightness-0 invert"
            referrerPolicy="no-referrer"
          />
          <p className="text-gray-400 text-sm">
            © 2024 kbeton.sk. Všetky práva vyhradené.
          </p>
          <div className="flex items-center space-x-6">
            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Globe className="w-5 h-5" /></a>
            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Share2 className="w-5 h-5" /></a>
            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><ThumbsUp className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-primary selection:text-white">
      <Header />
      <main className="pt-20">
        <Hero />
        <About />
        <Products />
        <Transport />
        <Calculator />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
