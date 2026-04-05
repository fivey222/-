import { motion } from 'framer-motion'

const Hero = () => {
  return (
    <section id="首页" className="min-h-screen flex items-center justify-center pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-8">
            <img 
              src="https://neeko-copilot.bytedance.net/api/text2image?prompt=professional%20avatar%20portrait&size=512x512" 
              alt="头像" 
              className="w-40 h-40 rounded-full mx-auto mb-6 border-4 border-blue-500/30"
            />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            你好，我是开发者
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl mx-auto">
            专注于前端开发，热爱创造美观、实用的用户界面
          </p>
          
          <motion.div
            className="flex justify-center space-x-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <a 
              href="#项目" 
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all"
            >
              查看项目
            </a>
            <a 
              href="#联系" 
              className="px-8 py-3 border-2 border-gray-700 rounded-full font-semibold hover:border-blue-500 hover:text-blue-500 transition-all"
            >
              联系我
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
