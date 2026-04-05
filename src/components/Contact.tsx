import { motion } from 'framer-motion'

const Contact = () => {
  return (
    <section id="联系" className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-12 text-center">联系方式</h2>
          
          <div className="bg-gray-900 rounded-xl p-8 border border-gray-800">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-semibold mb-6">联系信息</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
                      <span className="text-blue-400">📧</span>
                    </div>
                    <div>
                      <h4 className="text-sm text-gray-400 mb-1">邮箱</h4>
                      <p>contact@example.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
                      <span className="text-blue-400">🐙</span>
                    </div>
                    <div>
                      <h4 className="text-sm text-gray-400 mb-1">GitHub</h4>
                      <p>github.com/username</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
                      <span className="text-blue-400">💼</span>
                    </div>
                    <div>
                      <h4 className="text-sm text-gray-400 mb-1">LinkedIn</h4>
                      <p>linkedin.com/in/username</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-2xl font-semibold mb-6">发送消息</h3>
                <form className="space-y-4">
                  <div>
                    <input 
                      type="text" 
                      placeholder="您的姓名"
                      className="w-full px-4 py-2 bg-gray-800 rounded-lg border border-gray-700 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <input 
                      type="email" 
                      placeholder="您的邮箱"
                      className="w-full px-4 py-2 bg-gray-800 rounded-lg border border-gray-700 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <textarea 
                      placeholder="您的消息"
                      rows={4}
                      className="w-full px-4 py-2 bg-gray-800 rounded-lg border border-gray-700 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <button 
                    type="submit"
                    className="w-full py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all"
                  >
                    发送消息
                  </button>
                </form>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
