import { motion } from 'framer-motion'
import { useState } from 'react'
import { Github, ExternalLink } from 'lucide-react'
import resumeData from '../resumeData'

const ProjectCard = ({ project, index }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      viewport={{ once: true }}
      className="bg-tertiary p-5 rounded-2xl w-full h-[450px] relative overflow-hidden group hover:bg-gradient-to-br hover:from-purple-500/10 hover:to-cyan-500/10 transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <motion.div
          animate={{ 
            scale: isHovered ? 1.1 : 1,
            rotate: isHovered ? 5 : 0
          }}
          transition={{ duration: 0.3 }}
          className="w-full h-32 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-lg"
        />
      </div>

      <div className="relative z-10 h-full flex flex-col">
        <motion.div
          animate={{ scale: isHovered ? 1.02 : 1 }}
          transition={{ duration: 0.3 }}
          className="flex-1"
        >
          <h3 className="text-white font-bold text-[24px] mb-2">{project.name}</h3>
          <p className="text-secondary text-[14px] mb-4">{project.stack}</p>
          
          <div className="space-y-2">
            {project.bullets.map((bullet, bulletIndex) => (
              <motion.p
                key={bulletIndex}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: bulletIndex * 0.1 }}
                viewport={{ once: true }}
                className="text-white text-[13px] leading-[20px]"
              >
                • {bullet}
              </motion.p>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0.7 }}
          transition={{ duration: 0.3 }}
          className="flex gap-3 mt-4"
        >
          <motion.a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center hover:shadow-lg transition-shadow"
          >
            <Github size={20} className="text-white" />
          </motion.a>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 rounded-full border border-purple-500 flex items-center justify-center hover:bg-purple-500/20 transition-colors"
          >
            <ExternalLink size={20} className="text-purple-400" />
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  )
}

const Projects = () => {
  return (
    <div className="relative w-full min-h-screen mx-auto bg-black-gradient">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider">My work</p>
          <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px]">
            Projects
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px] mb-20"
        >
          Following projects showcase my skills and experience through real-world examples. 
          Each project is briefly described with links to code repositories and live demos.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {resumeData.projects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Projects