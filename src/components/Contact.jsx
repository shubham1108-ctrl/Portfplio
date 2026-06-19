function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-800 text-white py-20 px-8"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-10">
          Contact Me
        </h2>

        <p className="text-xl mb-4">
          📧 shubhamnk9579@gmail.com
        </p>

        <p className="text-xl mb-8">
          📱 +91 9579632434
        </p>

        <div className="flex justify-center gap-6">
          <a
            href="https://github.com/Shubham1108-ctrl"
            target="_blank"
            className="bg-blue-600 px-6 py-3 rounded-lg"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/shubham-kadam-b54093297"
            target="_blank"
            className="bg-blue-600 px-6 py-3 rounded-lg"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;