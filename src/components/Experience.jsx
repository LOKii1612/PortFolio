import { motion } from 'framer-motion'
import { Briefcase, MapPin, Calendar } from 'lucide-react'
import resumeData from '../resumeData'

const ExperienceCard = ({ experience, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="bg-black-gradient p-6 rounded-2xl shadow-card hover:shadow-lg transition-all duration-300"
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
          <Briefcase size={24} className="text-white" />
        </div>
        
        <div className="flex-1">
          <h3 className="text-white font-bold text-[20px] mb-2">{experience.role}</h3>
          <h4 className="text-purple-400 font-semibold text-[16px] mb-3">{experience.company}</h4>
          
          <div className="flex flex-wrap gap-4 mb-4 text-secondary text-[14px]">
            <div className="flex items-center gap-1">
              <Calendar size={16} />
              <span>{experience.timeline}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin size={16} />
              <span>{experience.location}</span>
            </div>
          </div>
          
          <ul className="space-y-2">
            {experience.bullets.map((bullet, bulletIndex) => (
              <motion.li
                key={bulletIndex}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: (index * 0.2) + (bulletIndex * 0.1) }}
                viewport={{ once: true }}
                className="text-secondary text-[14px] flex items-start gap-2"
              >
                <span className="w-2 h-2 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full mt-2 flex-shrink-0" />
                <span>{bullet}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  )
}

const Experience = () => {
  return (
    <div className="relative w-full min-h-screen mx-auto">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider">What I have done so far</p>
          <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px]">
            Work Experience
          </h2>
        </motion.div>

        <div className="mt-20 space-y-8">
          {resumeData.experience.map((experience, index) => (
            <ExperienceCard
              key={index}
              experience={experience}
              index={index}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Experience