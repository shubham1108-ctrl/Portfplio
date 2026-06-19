function Education() {
  return (
    <section
      id="education"
      className="bg-slate-900 text-white py-20 px-8"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
          Education
        </h2>

        <div className="bg-slate-800 p-8 rounded-2xl border border-blue-500">

          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-blue-400">
              PG-DAC (CDAC)
            </h3>

            <p className="text-gray-300 mt-2">
              Post Graduate Diploma in Advanced Computing
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-blue-400">
              BE Electronics & Telecommunication
            </h3>

            <p className="text-gray-300 mt-2">
              Trinity Academy of Engineering, Pune
            </p>

            <p className="text-gray-400">
              CGPA: 8.5
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Education;