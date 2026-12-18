
import { useState } from "react";

function Courses() {
  const [activeCategory, setActiveCategory] = useState("All");

  const courses = [
    {
      category: "Backend",
      duration: "6 WEEKS",
      title: "Node.js Foundations",
      description: "How Node runs JavaScript on the server, modules, npm and the file system — from Day 1.",
      features: ["Day-wise PPTs + PDF notes", "Hands-on exercises every session"],
      price: "₹2,999"
    },
    {
      category: "Backend",
      duration: "8 WEEKS",
      title: "Express.js: Basics to Advanced",
      description: "Routers, middleware, error handling and building clean REST APIs.",
      features: ["Downloadable notes series", "Build a full CRUD API"],
      price: "₹3,999"
    },
    {
      category: "Database",
      duration: "4 WEEKS",
      title: "MongoDB Mastery",
      description: "CRUD, query operators, regex and the aggregation pipeline, day by day.",
      features: ["Excel query cheat sheets", "Quizzes after every day"],
      price: "₹2,499"
    },
    {
      category: "Frontend",
      duration: "6 WEEKS",
      title: "React by Building",
      description: "Components, state, hooks and APIs — learned by shipping a Recipe Finder app.",
      features: ["Step-by-step project build", "Deploy and add it to your portfolio"],
      price: "₹3,499"
    }
  ];

  const categories = ["All", "Backend", "Frontend", "Database", "Career"];

  const filteredCourses =
    activeCategory === "All"
      ? courses
      : courses.filter(course => course.category === activeCategory);

  return (
    <div className="bg-[#f8f6f0] min-h-screen text-[#202020]">


      <section className="max-w-7xl mx-auto px-6 md:px-16 pt-20 pb-12">

        <p className="text-orange-700 text-sm font-bold mb-6">
          // courses
        </p>

        <h2 className="text-4xl md:text-6xl font-bold max-w-3xl leading-tight mb-6">
          Project-first courses that get you job-ready.
        </h2>

        <p className="text-gray-600 text-lg max-w-2xl leading-8">
          Each course comes with slides, bilingual notes, practice sheets
          and a project you build end to end.
        </p>

      </section>

      {/* FILTER BUTTONS */}
      <section className="max-w-7xl mx-auto px-6 md:px-16 pb-12">

        <div className="flex flex-wrap gap-3">

          {categories.map(category => (
            <button
              key={category} onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full border text-sm font-semibold transition ${activeCategory === category
                  ? "bg-black text-white border-[#202020]"
                  : "bg-transparent border-gray-300 "
                }`}
            >
              {category}
            </button>
          ))}

        </div>

      </section>

      {/* COURSE CARDS */}
      <section className="max-w-7xl mx-auto px-6 md:px-16 pb-24">

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {filteredCourses.map((course, index) => (

            <div
              key={course.title}
              className="bg-white border border-gray-200 rounded-xl p-8 flex flex-col hover:shadow-lg transition"
            >

              <div className="flex justify-between items-center mb-8">

                <span className="text-orange-600 text-xs font-bold tracking-wider">
                  {course.category.toUpperCase()}
                </span>

                <span className="text-gray-500 text-xs">
                  {course.duration}
                </span>

              </div>

              <h2 className="text-2xl font-bold mb-4">
                {course.title}
              </h2>

              <p className="text-gray-600 leading-7 mb-7">
                {course.description}
              </p>

              <div className="space-y-4 mb-10">

                {course.features.map(feature => (
                  <p key={feature} className="text-sm text-gray-700">
                    <span className="text-orange-600 mr-2">✓</span>
                    {feature}
                  </p>
                ))}

              </div>

              <div className="mt-auto flex justify-between items-center border-t border-gray-200 pt-6">

                <span className="text-2xl font-bold">
                  {course.price}
                </span>

                <button className="bg-black  text-white px-6 py-3 rounded-full font-semibold">
                  Enroll →
                </button>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* MENTORSHIP */}
      <section className="bg-[#202020] text-white py-20">

        <div className="max-w-7xl mx-auto px-6 md:px-16 grid md:grid-cols-2 gap-12 items-center">

          <div>

            <p className="text-orange-400 text-sm font-bold mb-6">
              30-DAY MENTORSHIP
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Elite Job Accelerator
            </h2>

            <p className="text-gray-300 leading-8 mb-8">
              A guided month to go from "applying everywhere" to a focused
              search — resume, LinkedIn, projects and mock interviews.
            </p>

            <button className="bg-orange-500 px-7 py-4 rounded-full font-semibold hover:bg-orange-600">
              Apply for the next batch →
            </button>

          </div>

          <div className="grid grid-cols-2 gap-4">

            {[
              ["WEEK 1", "ATS resume rebuild"],
              ["WEEK 2", "LinkedIn optimization"],
              ["WEEK 3", "Portfolio projects"],
              ["WEEK 4", "Interview prep"]
            ].map(item => (

              <div key={item[0]} className="border border-gray-600 rounded-xl p-6">
                <p className="text-white text-sm font-bold mb-4">
                  {item[0]}
                </p>
                <h3 className="text-xl font-semibold">{item[1]}</h3>
              </div>

            ))}

          </div>

        </div>

      </section>

      {/* COURSE BENEFITS */}
      <section className="max-w-7xl mx-auto px-6 md:px-16 py-24">

        <h2 className="text-4xl font-bold mb-12">
          Every course includes
        </h2>

        <div className="grid md:grid-cols-4 gap-8">

          {[
            ["Slides", "Clear PPTs for every session"],
            ["Session notes", "DOCX + PDF to revise anytime"],
            ["A real project", "Built live, pushed to GitHub"],
            ["Community access", "Doubt-clearing community"]
          ].map(item => (

            <div key={item[0]}>
              <h3 className="text-xl font-bold mb-3">{item[0]}</h3>
              <p className="text-gray-600 leading-7">{item[1]}</p>
            </div>

          ))}

        </div>

      </section>

    </div>
  );
}

export default Courses;
