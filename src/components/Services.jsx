import React from 'react'
import { motion } from 'framer-motion'
import { Rocket, Satellite, Wrench, Cpu, Shield, Zap, ArrowRight, CheckCircle } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: Rocket,
      title: 'Desenvolvimento de Foguetes',
      description: 'Criamos foguetes customizados para cargas específicas, desde satélites comerciais até missões científicas complexas.',
      features: ['Propulsão de alta eficiência', 'Sistemas de navegação avançados', 'Estruturas ultraleves'],
      color: 'from-gold to-lightGold'
    },
    {
      icon: Satellite,
      title: 'Lançamento Orbital',
      description: 'Serviços completos de lançamento para colocar satélites e cargas úteis em órbitas precisas.',
      features: ['Órbitas LEO, MEO e GEO', 'Missões multi-satélite', 'Janelas de lançamento flexíveis'],
      color: 'from-blue-400 to-blue-600'
    },
    {
      icon: Wrench,
      title: 'Manutenção Espacial',
      description: 'Tecnologia inovadora para manutenção e reparo de satélites em órbita.',
      features: ['Robótica espacial', 'Substituição de componentes', 'Extensão de vida útil'],
      color: 'from-green-400 to-green-600'
    },
    {
      icon: Cpu,
      title: 'Sistemas de Controle',
      description: 'Desenvolvimento de sistemas de controle de missão e telemetria avançada.',
      features: ['Controle remoto em tempo real', 'Análise de dados', 'Previsão de trajetórias'],
      color: 'from-purple-400 to-purple-600'
    },
    {
      icon: Shield,
      title: 'Consultoria Técnica',
      description: 'Expertise em engenharia aeroespacial para projetos customizados e soluções especializadas.',
      features: ['Análise de viabilidade', 'Otimização de custos', 'Gerenciamento de riscos'],
      color: 'from-red-400 to-red-600'
    },
    {
      icon: Zap,
      title: 'Pesquisa & Desenvolvimento',
      description: 'Inovação contínua em propulsão, materiais e tecnologias de próxima geração.',
      features: ['Novos combustíveis', 'Materiais compostos', 'Propulsão elétrica'],
      color: 'from-orange-400 to-orange-600'
    }
  ]

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-secondary to-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Nossos <span className="gradient-text">Serviços</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Oferecemos soluções completas em tecnologia aeroespacial, desde o conceito inicial 
            até a execução de missões complexas no espaço.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="glass-effect rounded-2xl p-8 h-full flex flex-col"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <motion.div
                className={`w-20 h-20 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6`}
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.8 }}
              >
                <service.icon className="w-10 h-10 text-white" />
              </motion.div>

              <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
              <p className="text-gray-300 leading-relaxed mb-6 flex-grow">
                {service.description}
              </p>

              <div className="space-y-3 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <motion.div
                    key={featureIndex}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: (index * 0.1) + (featureIndex * 0.1) }}
                    viewport={{ once: true }}
                  >
                    <CheckCircle className="w-5 h-5 text-gold flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </motion.div>
                ))}
              </div>

              <motion.button
                className="mt-auto bg-gold-gradient text-white px-6 py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Saiba Mais
                <ArrowRight className="w-4 h-4" />
              </motion.button>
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
              Projetos <span className="gradient-text">Personalizados</span>
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Cada missão espacial é única. Nossa equipe trabalha em estreita colaboração com 
              nossos clientes para desenvolver soluções customizadas que atendam às necessidades 
              específicas de cada projeto, desde pequenos CubeSats até grandes cargas comerciais.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <motion.button
                className="bg-gold-gradient text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Solicite um Orçamento
              </motion.button>
              <motion.button
                className="border-2 border-gold text-gold px-8 py-4 rounded-full font-semibold text-lg hover:bg-gold hover:text-white transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Ver Portfolio
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}