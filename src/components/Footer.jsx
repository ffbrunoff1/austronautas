import React from 'react'
import { motion } from 'framer-motion'
import { Rocket, Mail, Phone, MapPin, ArrowUp } from 'lucide-react'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const footerLinks = {
    empresa: [
      { name: 'Sobre Nós', href: '#about' },
      { name: 'Nossa História', href: '#about' },
      { name: 'Equipe', href: '#about' },
      { name: 'Carreiras', href: '#contact' }
    ],
    servicos: [
      { name: 'Desenvolvimento de Foguetes', href: '#services' },
      { name: 'Lançamento Orbital', href: '#services' },
      { name: 'Manutenção Espacial', href: '#services' },
      { name: 'Consultoria', href: '#services' }
    ],
    contato: [
      { name: 'Fale Conosco', href: '#contact' },
      { name: 'Suporte Técnico', href: '#contact' },
      { name: 'Parcerias', href: '#contact' },
      { name: 'Imprensa', href: '#contact' }
    ]
  }

  return (
    <footer className="bg-gradient-to-t from-primary to-secondary pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div 
              className="flex items-center space-x-3 mb-6"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <div className="relative">
                <Rocket className="h-10 w-10 text-gold" />
                <motion.div
                  className="absolute -top-1 -right-1 w-3 h-3 bg-lightGold rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
              <h3 className="text-3xl font-bold text-white">Austronautas</h3>
            </motion.div>
            
            <p className="text-gray-300 leading-relaxed mb-6">
              Explorando o futuro e construindo para o espaço. Sua jornada além das estrelas 
              começa conosco.
            </p>
            
            <div className="space-y-3">
              <motion.div 
                className="flex items-center gap-3 text-gray-300"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <Phone className="w-5 h-5 text-gold" />
                <span>+55 (11) 9999-9999</span>
              </motion.div>
              <motion.div 
                className="flex items-center gap-3 text-gray-300"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <Mail className="w-5 h-5 text-gold" />
                <span>contato@austronautas.com</span>
              </motion.div>
              <motion.div 
                className="flex items-center gap-3 text-gray-300"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <MapPin className="w-5 h-5 text-gold" />
                <span>São Paulo, SP</span>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-bold text-white mb-6">Empresa</h4>
            <ul className="space-y-3">
              {footerLinks.empresa.map((link, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <a 
                    href={link.href} 
                    className="text-gray-300 hover:text-gold transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-bold text-white mb-6">Serviços</h4>
            <ul className="space-y-3">
              {footerLinks.servicos.map((link, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <a 
                    href={link.href} 
                    className="text-gray-300 hover:text-gold transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-bold text-white mb-6">Contato</h4>
            <ul className="space-y-3">
              {footerLinks.contato.map((link, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <a 
                    href={link.href} 
                    className="text-gray-300 hover:text-gold transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
            
            <motion.div
              className="mt-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <h5 className="text-lg font-semibold text-white mb-4">Newsletter</h5>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Seu e-mail"
                  className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-gold"
                />
                <motion.button
                  className="bg-gold-gradient px-4 py-2 rounded-lg font-semibold text-white"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Inscrever
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className="border-t border-white/20 pt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-300 text-center md:text-left">
              <p>&copy; 2023 Austronautas. Todos os direitos reservados.</p>
              <p className="text-sm mt-1">
                Criado com <a href="https://papum.ai" target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">Papum</a>.
              </p>
            </div>
            
            <motion.button
              onClick={scrollToTop}
              className="bg-gold-gradient p-3 rounded-full text-white hover:shadow-lg transition-all duration-300"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}