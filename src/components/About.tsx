import { motion } from 'framer-motion'
import { skills } from '../data/skills'

const About = () => {
  return (
    <section id="关于" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-12 text-center">关于我</h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold mb-6">我的技能</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill}
                    className="bg-gray-900 p-4 rounded-lg border border-gray-800 text-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-semibold mb-6">个人介绍</h3>
              <p className="text-gray-400 mb-4 leading-relaxed">
                我是一名热爱前端开发的工程师，拥有多年的开发经验。我致力于创建美观、响应式和用户友好的网站。
              </p>
              <p className="text-gray-400 leading-relaxed">
                在我的职业生涯中，我参与了多个项目的开发，从简单的静态网站到复杂的单页应用。我喜欢学习新技术，并将它们应用到实际项目中。
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
