import { motion } from 'framer-motion'
import resumeData from '../resumeData'
import Lokesh from '../assets/Port_pic.png'

const About = () => {
  return (
    <div className="relative w-full min-h-screen mx-auto bg-black-gradient">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider">Introduction</p>
          <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px]">
            About Me
          </h2>
        </motion.div>

        <div className="mt-20 flex flex-col lg:flex-row items-center gap-10">
          {/* Profile Photo */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:w-[300px] w-[250px] flex-shrink-0"
          >
            <div className="relative">
              <div className="w-64 h-64 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full p-2">
                <div className="w-full h-full bg-primary rounded-full flex items-center justify-center overflow-hidden">
                  <img src={Lokesh} alt="Lokesh" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <p className="text-secondary text-[17px] max-w-3xl leading-[30px] mb-6">
              I'm a passionate {resumeData.title} with expertise in full-stack development, 
              connecting with LLMs and AI agents, and blockchain technologies. Currently pursuing B.Tech in Computer Science 
              at VIT with a strong academic record of {resumeData.education[0].gpa}.
            </p>
            <p className="text-secondary text-[17px] max-w-3xl leading-[30px] mb-6">
              I specialize in building scalable web applications using React, Node.js, and modern databases. 
              My experience spans from developing railway management systems to creating 
              analysis platforms and secure blockchain dApps with smart contracts.
            </p>
            <p className="text-secondary text-[17px] max-w-3xl leading-[30px] mb-8">
              Beyond coding, I've led teams as HR-Head of Nutrition Club at VIT and contributed to 
              technical content creation, increasing site traffic by 20%. I'm AWS Certified and 
              passionate about creating innovative solutions that make a real impact.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default About