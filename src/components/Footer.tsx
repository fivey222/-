import { motion } from 'framer-motion'

const Footer = () => {
  return (
    <footer className="py-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-400 mb-4">© 2024 个人作品集. All rights reserved.</p>
          <div className="flex justify-center space-x-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              隐私政策
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              使用条款
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              联系方式
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
