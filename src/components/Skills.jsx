function Skills() {
  const skillCategories = [
    {
      title: "Languages",
      skills: ["Java", "JavaScript", "Dart", "C#", "C", "C++"],
    },
    {
      title: "Frameworks",
      skills: [
        "Spring Boot",
        "React JS",
        "Node.js",
        "Express.js",
        "Flutter",
        ".NET Core",
      ],
    },
    {
      title: "Databases",
      skills: ["MySQL", "SQL Server", "Firebase", "Firestore"],
    },
    {
      title: "DevOps",
      skills: [
        "Docker",
        "Kubernetes",
        "GitHub Actions",
        "CI/CD",
      ],
    },
    {
      title: "Concepts",
      skills: [
        "REST APIs",
        "JWT Auth",
        "OOP",
        "SOLID",
        "DSA",
        "MVC",
        "Agile Scrum",
      ],
    },
    {
      title: "Tools",
      skills: [
        "Git",
        "GitHub",
        "Postman",
        "VS Code",
        "IntelliJ IDEA",
        "Android Studio",
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="bg-slate-900 text-white py-20 px-8"
    >
      <h2 className="text-4xl font-bold text-center mb-14">
        Skills & Technologies
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {skillCategories.map((category, index) => (
          <div
            key={index}
            className="bg-slate-800 border border-blue-500 rounded-2xl p-6 hover:scale-105 transition duration-300"
          >
            <h3 className="text-2xl font-semibold text-blue-400 mb-5">
              {category.title}
            </h3>

            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="bg-slate-700 px-3 py-2 rounded-lg text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Skills;