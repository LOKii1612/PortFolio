import { motion } from 'framer-motion'

const Loader = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-primary">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center gap-4"
      >
        <div className="relative">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-purple-500/20 border-t-purple-500 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="absolute inset-2 w-12 h-12 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full"
          />
        </div>
        <motion.p
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-white font-medium"
        >
          Loading 3D Experience...
        </motion.p>
      </motion.div>
    </div>
  )
}

export default Loader