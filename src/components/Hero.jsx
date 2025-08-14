import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Rocket, Star, Zap } from 'lucide-react'

export default function Hero() {
  const floatingElements = [
    { icon: Star, delay: 0, x: 100, y: 100 },
    { icon: Zap, delay: 0.5, x: -80, y: 150 },
    { icon: Rocket, delay: 1, x: 120, y: 250 },
    { icon: Star, delay: 1.5, x: -100, y: 300 }
  ]

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-space-gradient">
      <div className="absolute inset-0 space-stars"></div>
      
      {floatingElements.map((element, index) => (
        <motion.div
          key={index}
          className="absolute opacity-20"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: 0.2, 
            scale: 1,
            x: [0, element.x, 0],
            y: [0, element.y, 0]
          }}
          transition={{ 
            duration: 8,
            delay: element.delay,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut"
          }}
          style={{
            left: `${20 + Math.random() * 60}%`,
            top: `${20 + Math.random() * 60}%`
          }}
        >
          <element.icon className="w-8 h-8 text-gold" />
        </motion.div>
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <motion.h1
            className="text-5xl md:text-7xl font-bold text-white text-shadow-lg"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            Explorando o{' '}
            <span className="gradient-text">Futuro</span>
            <br />
            Construindo Para o{' '}
            <span className="gradient-text">Espaço</span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Austronautas é líder na inovação e desenvolvimento de foguetes de alta performance, 
            dedicando-se a expandir os limites da exploração espacial e transporte orbital.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <motion.button
              className="bg-gold-gradient text-white px-8 py-4 rounded-full font-semibold text-lg flex items-center gap-3 hover:shadow-xl transition-all duration-300"
              whileHover={{ 
                scale: 1.05, 
                boxShadow: '0 20px 40px rgba(233, 69, 96, 0.4)' 
              }}
              whileTap={{ scale: 0.95 }}
            >
              Descubra Como Levamos Você Além das Estrelas
              <ArrowRight className="w-5 h-5" />
            </motion.button>

            <motion.button
              className="border-2 border-gold text-gold px-8 py-4 rounded-full font-semibold text-lg hover:bg-gold hover:text-white transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Explorar Tecnologia
            </motion.button>
          </motion.div>

          <motion.div
            className="pt-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <motion.div
                className="glass-effect rounded-xl p-6 text-center"
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="w-16 h-16 bg-gold-gradient rounded-full flex items-center justify-center mx-auto mb-4">
                  <Rocket className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Inovação</h3>
                <p className="text-gray-300">Tecnologia de ponta em cada projeto</p>
              </motion.div>

              <motion.div
                className="glass-effect rounded-xl p-6 text-center"
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="w-16 h-16 bg-gold-gradient rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Excelência</h3>
                <p className="text-gray-300">Qualidade incomparável em cada missão</p>
              </motion.div>

              <motion.div
                className="glass-effect rounded-xl p-6 text-center"
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="w-16 h-16 bg-gold-gradient rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Performance</h3>
                <p className="text-gray-300">Resultados que superam expectativas</p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-1 h-16 bg-gradient-to-b from-gold to-transparent rounded-full"></div>
      </motion.div>
    </section>
  )
}