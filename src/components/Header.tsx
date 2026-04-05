import { motion } from 'framer-motion'

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-dark-bg/95 backdrop-blur-sm z-50 border-b border-gray-800">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <motion.div 
            className="text-xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            个人作品集
          </motion.div>
          
          <div className="hidden md:flex space-x-8">
            {['首页', '关于', '项目', '联系'].map((item) => (
              <motion.a
                key={item}
                href={`#${item}`}
                className="text-gray-300 hover:text-white transition-colors"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                {item}
              </motion.a>
            ))}
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header
