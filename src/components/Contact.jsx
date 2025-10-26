import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, Linkedin, Github, Send } from 'lucide-react'
import resumeData from '../resumeData'

const Contact = () => {
  const formRef = useRef()
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    
    setTimeout(() => {
      setLoading(false)
      alert('Thank you! I will get back to you as soon as possible.')
      setForm({ name: '', email: '', message: '' })
    }, 2000)
  }

  return (
    <div className="relative w-full min-h-screen mx-auto">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider">Get in touch</p>
          <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px]">
            Contact
          </h2>
        </motion.div>

        <div className="mt-20 flex flex-col lg:flex-row gap-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex-1 bg-black-gradient p-8 rounded-2xl"
          >
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <label className="flex flex-col">
                  <span className="text-white font-medium mb-2">Your Name</span>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="What's your name?"
                    className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium focus:ring-2 focus:ring-purple-500 transition-all"
                    required
                  />
                </label>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <label className="flex flex-col">
                  <span className="text-white font-medium mb-2">Your Email</span>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="What's your email?"
                    className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium focus:ring-2 focus:ring-purple-500 transition-all"
                    required
                  />
                </label>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <label className="flex flex-col">
                  <span className="text-white font-medium mb-2">Your Message</span>
                  <textarea
                    rows={7}
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="What would you like to say?"
                    className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium resize-none focus:ring-2 focus:ring-purple-500 transition-all"
                    required
                  />
                </label>
              </motion.div>

              <motion.button
                type="submit"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                viewport={{ once: true }}
                className="bg-gradient-to-r from-purple-500 to-cyan-500 py-3 px-8 rounded-xl outline-none w-full text-white font-bold shadow-md hover:shadow-lg transition-shadow flex items-center justify-center gap-2 disabled:opacity-50"
                disabled={loading}
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Send size={20} />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>

          <div className="lg:w-[400px] flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="h-[300px] flex items-center justify-center"
            >
              <div className="relative">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  className="w-32 h-32 border-4 border-purple-500 rounded-full"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-4 w-24 h-24 border-4 border-cyan-500 rounded-full"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Mail size={40} className="text-purple-400" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-black-gradient p-6 rounded-2xl"
            >
              <h3 className="text-white font-bold text-[20px] mb-6">Let's Connect</h3>
              
              <div className="space-y-4">
                <motion.a
                  href={`mailto:${resumeData.email}`}
                  whileHover={{ scale: 1.05, x: 10 }}
                  className="flex items-center gap-3 text-secondary hover:text-white transition-colors"
                >
                  <Mail size={20} className="text-purple-400" />
                  <span>{resumeData.email}</span>
                </motion.a>

                <motion.a
                  href={`tel:${resumeData.phone}`}
                  whileHover={{ scale: 1.05, x: 10 }}
                  className="flex items-center gap-3 text-secondary hover:text-white transition-colors"
                >
                  <Phone size={20} className="text-purple-400" />
                  <span>{resumeData.phone}</span>
                </motion.a>

                <motion.a
                  href={resumeData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, x: 10 }}
                  className="flex items-center gap-3 text-secondary hover:text-white transition-colors"
                >
                  <Linkedin size={20} className="text-purple-400" />
                  <span>LinkedIn Profile</span>
                </motion.a>

                <motion.a
                  href={resumeData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, x: 10 }}
                  className="flex items-center gap-3 text-secondary hover:text-white transition-colors"
                >
                  <Github size={20} className="text-purple-400" />
                  <span>GitHub Profile</span>
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact