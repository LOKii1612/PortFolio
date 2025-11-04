import { motion } from 'framer-motion'
import { Code, Wrench, GitBranch, Brain, Database, Users } from 'lucide-react'
import resumeData from '../resumeData'

const skillCategories = [
  {
    title: "Languages",
    icon: Code,
    skills: resumeData.skills.languages,
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "Frameworks",
    icon: Wrench,
    skills: resumeData.skills.frameworks,
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "DevOps",
    icon: GitBranch,
    skills: resumeData.skills.devops,
    color: "from-green-500 to-teal-500"
  },
  {
    title: "AI Tools & Frameworks",
    icon: Brain,
    skills: resumeData.skills.aitools,
    color: "from-orange-500 to-red-500"
  },
  {
    title: "AI Libraries & Platforms",
    icon: Brain,
    skills: resumeData.skills.aiplatforms,
    color: "from-indigo-500 to-purple-500"
  },
  {
    title: "Databases",
    icon: Database,
    skills: resumeData.skills.db,
    color: "from-yellow-500 to-orange-500"
  },
  {
    title: "Soft Skills",
    icon: Users,
    skills: resumeData.skills.soft,
    color: "from-pink-500 to-rose-500"
  }
]

const SkillCard = ({ category, index }) => {
  const IconComponent = category.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="bg-black-gradient p-6 rounded-2xl shadow-card hover:shadow-lg transition-all duration-300"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-full flex items-center justify-center`}>
          <IconComponent size={24} className="text-white" />
        </div>
        <h3 className="text-white font-bold text-[18px]">{category.title}</h3>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill, skillIndex) => (
          <motion.span
            key={skillIndex}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: (index * 0.1) + (skillIndex * 0.05) }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            className={`px-3 py-1 bg-gradient-to-r ${category.color} bg-opacity-20 text-white text-[14px] rounded-full border border-opacity-30 hover:border-opacity-60 transition-all cursor-default`}
            style={{
              borderColor: `rgb(${category.color.includes('purple') ? '168, 85, 247' : 
                              category.color.includes('blue') ? '59, 130, 246' :
                              category.color.includes('green') ? '34, 197, 94' :
                              category.color.includes('orange') ? '249, 115, 22' :
                              category.color.includes('indigo') ? '99, 102, 241' :
                              category.color.includes('yellow') ? '234, 179, 8' :
                              '236, 72, 153'})`
            }}
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </motion.div>
  )
}

const SkillsNew = () => {
  return (
    <div className="relative w-full min-h-screen mx-auto">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider">What I know</p>
          <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px]">
            Skills
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <SkillCard
              key={index}
              category={category}
              index={index}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default SkillsNew