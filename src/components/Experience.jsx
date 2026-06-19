function Experience() {
  return (
    <section
      id="experience"
      className="bg-slate-800 text-white py-20 px-8"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
          Experience
        </h2>

        <div className="bg-slate-900 p-8 rounded-2xl border border-blue-500">
          <h3 className="text-2xl font-semibold text-blue-400">
            Mobile App Development Intern
          </h3>

          <p className="text-gray-400 mt-2">
            Incubators Pvt Ltd | Jan 2024 - Mar 2024
          </p>

          <ul className="mt-6 space-y-3 text-gray-300">
            <li>• Worked on 2 live Flutter applications</li>
            <li>• Fixed 15+ production bugs</li>
            <li>• Participated in Agile development process</li>
            <li>• Managed code using Git and GitHub</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Experience;