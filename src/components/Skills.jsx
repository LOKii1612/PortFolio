// import { motion } from 'framer-motion'
// import resumeData from '../resumeData'

// const SkillBadge = ({ skill, index }) => {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 50 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.5, delay: index * 0.1 }}
//       whileHover={{ scale: 1.05, rotateY: 10 }}
//       viewport={{ once: true }}
//       className="bg-tertiary p-6 rounded-xl min-h-[200px] flex flex-col items-center justify-center group hover:bg-gradient-to-r hover:from-purple-500/20 hover:to-cyan-500/20 transition-all duration-300"
//     >
//       <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
//         <span className="text-white font-bold text-xl">{skill.charAt(0)}</span>
//       </div>
//       <h3 className="text-white text-[18px] font-bold text-center">{skill}</h3>
//     </motion.div>
//   )
// }

// const Skills = () => {
//   const allSkills = [
//     ...resumeData.skills.languages,
//     ...resumeData.skills.frameworks,
//     ...resumeData.skills.devops,
//     ...resumeData.skills.db
//   ]

//   return (
//     <div className="relative w-full min-h-screen mx-auto">
//       <div className="max-w-7xl mx-auto px-6">
//         <motion.div
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           transition={{ duration: 0.5 }}
//           viewport={{ once: true }}
//         >
//           <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider">What I know</p>
//           <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px]">
//             Skills & Technologies
//           </h2>
//         </motion.div>

//         {/* Animated Background Text */}
//         <div className="absolute inset-0 w-full h-full opacity-10 pointer-events-none overflow-hidden">
//           <motion.div
//             animate={{ x: [-100, 100], y: [0, -50] }}
//             transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
//             className="absolute top-20 left-10 text-6xl font-bold text-purple-500"
//           >
//             CODE
//           </motion.div>
//           <motion.div
//             animate={{ x: [100, -100], y: [0, 50] }}
//             transition={{ duration: 15, repeat: Infinity, repeatType: "reverse" }}
//             className="absolute top-1/2 right-10 text-6xl font-bold text-cyan-500"
//           >
//             BUILD
//           </motion.div>
//           <motion.div
//             animate={{ x: [0, 50], y: [50, -50] }}
//             transition={{ duration: 25, repeat: Infinity, repeatType: "reverse" }}
//             className="absolute bottom-20 left-1/2 text-6xl font-bold text-purple-400"
//           >
//             DEPLOY
//           </motion.div>
//         </div>

//         <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 relative z-10">
//           {allSkills.map((skill, index) => (
//             <SkillBadge key={skill} skill={skill} index={index} />
//           ))}
//         </div>

//         {/* Soft Skills Section */}
//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//           className="mt-20"
//         >
//           <h3 className="text-white font-bold text-[24px] mb-8 text-center">Soft Skills</h3>
//           <div className="flex flex-wrap justify-center gap-4">
//             {resumeData.skills.soft.map((skill, index) => (
//               <motion.span
//                 key={skill}
//                 initial={{ opacity: 0, scale: 0 }}
//                 whileInView={{ opacity: 1, scale: 1 }}
//                 transition={{ duration: 0.5, delay: index * 0.1 }}
//                 whileHover={{ scale: 1.1 }}
//                 viewport={{ once: true }}
//                 className="bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30 py-3 px-6 rounded-full text-white text-[16px] font-medium hover:border-purple-500 transition-colors cursor-default"
//               >
//                 {skill}
//               </motion.span>
//             ))}
//           </div>
//         </motion.div>

        
//       </div>
//     </div>
//   )
// }

// export default Skills