import { motion } from 'framer-motion'
import { Mail, Phone, Linkedin, Github } from 'lucide-react'

const ContactInfo = () => {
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

        <div className="mt-20 flex justify-center">
          <div className="max-w-2xl w-full flex flex-col lg:flex-row gap-10">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex-1 h-[300px] flex items-center justify-center"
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
              className="flex-1 bg-black-gradient p-6 rounded-2xl"
            >
              <h3 className="text-white font-bold text-[20px] mb-6">Let's Connect</h3>
              
              <div className="space-y-4">
                <motion.a
                  href="mailto:lokeshnuli16@gmail.com"
                  whileHover={{ scale: 1.05, x: 10 }}
                  className="flex items-center gap-3 text-secondary hover:text-white transition-colors"
                >
                  <Mail size={20} className="text-purple-400" />
                  <span>lokeshnuli16@gmail.com</span>
                </motion.a>

                <motion.a
                  href="tel:+91-6304670306"
                  whileHover={{ scale: 1.05, x: 10 }}
                  className="flex items-center gap-3 text-secondary hover:text-white transition-colors"
                >
                  <Phone size={20} className="text-purple-400" />
                  <span>+91-6304670306</span>
                </motion.a>

                <motion.a
                  href="https://www.linkedin.com/in/nuli-lokesh-nuli/"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, x: 10 }}
                  className="flex items-center gap-3 text-secondary hover:text-white transition-colors"
                >
                  <Linkedin size={20} className="text-purple-400" />
                  <span>LinkedIn Profile</span>
                </motion.a>

                <motion.a
                  href="https://github.com/LOKii1612"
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

export default ContactInfo