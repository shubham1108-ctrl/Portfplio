import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
function Hero() {
  return (
    <section className="min-h-screen bg-slate-900 text-white flex flex-col justify-center items-center text-center px-4">

     <motion.img
  initial={{ opacity: 0, scale: 0.8 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.8 }}
  src="/profile.jpg"
  alt="Profile"
  className="float-animation w-52 h-52 rounded-full border-4 border-blue-500 object-cover mb-6"
/>

      <motion.h1
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  className="text-6xl font-bold"
>
  Shubham Kadam
</motion.h1>
<TypeAnimation
  sequence={[
    "Full Stack Developer",
    1500,
    "Java Developer",
    1500,
    "Flutter Developer",
    1500,
    "Spring Boot Developer",
    1500,
  ]}
  wrapper="h2"
  speed={50}
  repeat={Infinity}
  className="text-3xl text-blue-400 mt-4 font-semibold"
/>

      <p className="mt-4 text-xl text-gray-300">
        Java • Spring Boot • MERN Stack • Flutter • .NET
      </p>

      <p className="mt-5 text-gray-400 max-w-2xl leading-8">
        Building scalable web and mobile applications with modern
        technologies. Passionate about solving real-world problems
        through software development.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <a
          href="/resume.pdf"
          target="_blank"
          className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Download Resume
        </a>

        <a
          href="https://github.com/Shubham1108-ctrl"
          target="_blank"
          className="border border-blue-500 px-6 py-3 rounded-lg hover:bg-blue-600 transition"
        >
          GitHub
        </a>

        <a
          href="https://linkedin.com/in/shubham-kadam-b54093297"
          target="_blank"
          className="border border-blue-500 px-6 py-3 rounded-lg hover:bg-blue-600 transition"
        >
          LinkedIn
        </a>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-14">

        <div>
          <h3 className="text-3xl font-bold text-blue-400">4+</h3>
          <p className="text-gray-400">Projects</p>
        </div>

        <div>
          <h3 className="text-3xl font-bold text-blue-400">2+</h3>
          <p className="text-gray-400">Live Apps</p>
        </div>

        <div>
          <h3 className="text-3xl font-bold text-blue-400">1</h3>
          <p className="text-gray-400">Internship</p>
        </div>

        <div>
          <h3 className="text-3xl font-bold text-blue-400">PG-DAC</h3>
          <p className="text-gray-400">CDAC</p>
        </div>

      </div>

    </section>
  );
}

export default Hero;