import React from 'react'
import { motion } from 'framer-motion'
import { Target, Award, Users, Rocket, Zap, Shield } from 'lucide-react'

export default function About() {
  const stats = [
    { icon: Rocket, number: '50+', label: 'Missões Completadas' },
    { icon: Award, number: '15+', label: 'Anos de Experiência' },
    { icon: Users, number: '200+', label: 'Especialistas' },
    { icon: Shield, number: '99.9%', label: 'Taxa de Sucesso' }
  ]

  const values = [
    {
      icon: Target,
      title: 'Missão',
      description: 'Revolucionar a exploração espacial através de tecnologia inovadora e sustentável, tornando o espaço acessível para a humanidade.',
      color: 'from-gold to-lightGold'
    },
    {
      icon: Zap,
      title: 'Visão',
      description: 'Ser a empresa líder mundial em tecnologia de foguetes, expandindo as fronteiras do possível no transporte espacial.',
      color: 'from-blue-400 to-blue-600'
    },
    {
      icon: Shield,
      title: 'Valores',
      description: 'Segurança, inovação, sustentabilidade e excelência técnica em cada projeto que desenvolvemos.',
      color: 'from-green-400 to-green-600'
    }
  ]

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-primary to-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Sobre a <span className="gradient-text">Austronautas</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Desde nossa fundação, temos sido pioneiros na construção de foguetes que redefininem 
            os padrões da indústria espacial, combinando engenharia de precisão com visão futurista.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="text-center glass-effect rounded-xl p-6"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <motion.div
                className="w-16 h-16 bg-gold-gradient rounded-full flex items-center justify-center mx-auto mb-4"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <stat.icon className="w-8 h-8 text-white" />
              </motion.div>
              <motion.h3
                className="text-3xl font-bold gradient-text mb-2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                {stat.number}
              </motion.h3>
              <p className="text-gray-300 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              className="glass-effect rounded-2xl p-8 h-full"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <motion.div
                className={`w-20 h-20 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center mb-6`}
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.8 }}
              >
                <value.icon className="w-10 h-10 text-white" />
              </motion.div>
              
              <h3 className="text-2xl font-bold text-white mb-4">{value.title}</h3>
              <p className="text-gray-300 leading-relaxed">{value.description}</p>
              
              <motion.div
                className="mt-6 h-1 bg-gradient-to-r from-gold to-lightGold rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                transition={{ duration: 1, delay: index * 0.3 }}
                viewport={{ once: true }}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="glass-effect rounded-2xl p-12 max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-white mb-6">
              Nossa História de <span className="gradient-text">Inovação</span>
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Fundada por visionários da engenharia aeroespacial, a Austronautas nasceu do sonho de 
              tornar o espaço mais acessível. Nossa equipe multidisciplinar combina décadas de experiência 
              em propulsão, sistemas de navegação e materiais avançados para criar soluções que ultrapassam 
              os limites do que é possível.
            </p>
            <motion.button
              className="bg-gold-gradient text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Conheça Nossa Equipe
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}