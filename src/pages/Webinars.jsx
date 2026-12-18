
import { CalendarDays, Clock3, Video } from "lucide-react";

function Webinars() {
  const programs = [
    {
      category: "3-DAY MASTERCLASS",
      title: "AI Job Search Accelerator",
      description:
        "ATS resume formats, an application tracker and a full program workbook.",
    },
    {
      category: "WEBINAR",
      title: "LinkedIn Mastery",
      description:
        "Profile optimization with a masterclass guide and agenda.",
    },
    {
      category: "CAREER WEBINAR",
      title: "Job Hunt 2026",
      description:
        "Where the openings are and how to apply smarter this year.",
    },
    {
      category: "30-DAY MENTORSHIP",
      title: "Elite Job Accelerator",
      description:
        "A month of guided resume, LinkedIn, project and interview work.",
    },
  ];

  const learnings = [
    "A clear picture of today's fresher hiring process",
    "Problem-solving patterns worth practising first",
    "A workflow for building projects with free AI tools",
  ];

  return (
    <main className="bg-[#f8f6f0] text-[#202020] min-h-screen">

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 md:px-16 py-20 md:py-24">

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">

          {/* LEFT CONTENT */}
          <div>

            <p className="text-orange-700 font-semibold text-sm mb-6">
              // Next Live Session · Free
            </p>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Freshers' hiring has changed. Build projects with AI.
            </h1>

            <p className="text-gray-600 text-lg leading-8 mb-8">
              A live session on what companies test now, the problem-solving
              patterns that keep showing up, and how to ship real projects
              using free LLMs and AI coding tools.
            </p>


            {/* SESSION DETAILS */}
            <div className="flex flex-wrap gap-8 mb-8">

              {/* DATE */}
              <div className="flex items-center gap-3">
                <div className="bg-white border border-[#e5e2dc] rounded-xl p-3">
                  <CalendarDays size={22} className="text-orange-600" />
                </div>
                <div>
                  <p className="text-BLACK text-xs font-bold">DATE</p>
                  <p className="text-sm font-semibold mt-1">[DATE]</p>
                </div>
              </div>


              <div className="flex items-center gap-3">
                <div className="bg-BLACK border border-[#e5e2dc] rounded-xl p-3">
                  <Clock3 size={22} className="text-orange-600" />
                </div>
                <div>
                  <p className="text-black text-xs font-bold">TIME</p>
                  <p className="text-sm font-semibold mt-1">[TIME] IST</p>
                </div>
              </div>


              <div className="flex items-center gap-3">
                <div className="bg-white border border-[#e5e2dc] rounded-xl p-3">
                  <Video size={22} className="text-orange-600" />
                </div>
                <div>
                  <p className="text-black text-xs font-bold">FORMAT</p>
                  <p className="text-sm font-semibold mt-1">Online · Live</p>
                </div>
              </div>

            </div>



            <h2 className="text-2xl font-bold mb-6">
              You'll walk away with
            </h2>

            <div className="space-y-4">

              {learnings.map((item, index) => (
                <div key={item} className="flex items-start gap-4">

                  <span className="text-orange-600 font-bold text-base">
                    0{index + 1}
                  </span>

                  <p className="text-base text-gray-700 leading-7">
                    {item}
                  </p>

                </div>
              ))}

            </div>

          </div>

          {/* REGISTRATION FORM */}
          <div className="bg-white border border-gray-200 rounded-2xl p-8 md:p-10 shadow-sm">

            <h2 className="text-3xl font-bold mb-3">
              Reserve your seat
            </h2>

            <p className="text-gray-500 text-base mb-8">
              The joining link is emailed to you before the session.
            </p>

            <form
              className="space-y-5"
              onSubmit={(e) => e.preventDefault()}
            >


              <div>
                <label className="block text-sm font-semibold mb-2">
                  Full name
                </label>

                <input
                  type="text"
                  placeholder="Your name"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-base outline-none focus:border-orange-500"
                />
              </div>


              <div>
                <label className="block text-sm font-semibold mb-2">
                  Email
                </label>

                <input
                  type="email"
                  placeholder="Your email address"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-base outline-none focus:border-orange-500"
                />
              </div>


              <div>
                <label className="block text-sm font-semibold mb-2">
                  College
                </label>

                <input
                  type="text"
                  placeholder="Your college name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-base outline-none focus:border-orange-500"
                />
              </div>

              {/* year */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Year
                </label>

                <select
                  required
                  defaultValue=""
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-base outline-none focus:border-orange-500 bg-white"
                >
                  <option value="" disabled>Select your year</option>
                  <option>1st Year</option>
                  <option>2nd Year</option>
                  <option>3rd Year</option>
                  <option>Final Year</option>
                  <option>Graduate</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-full font-semibold transition duration-300"
              >
                Register for free →
              </button>

            </form>

          </div>

        </div>
      </section>


      <section className="bg-[#eeeae1] py-20 md:py-24">

        <div className="max-w-7xl mx-auto px-6 md:px-16">

          <h2 className="text-4xl md:text-5xl font-bold mb-12">
            Past programs
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">

            {programs.map((program) => (
              <div
                key={program.title}
                className="bg-white border border-gray-200 rounded-xl p-7 hover:shadow-lg transition"
              >

                <p className="text-black text-sm font-bold mb-6">
                  {program.category}
                </p>

                <h3 className="text-2xl font-bold mb-4">
                  {program.title}
                </h3>

                <p className="text-gray-600 text-base leading-7">
                  {program.description}
                </p>

              </div>
            ))}

          </div>

          <div className="mt-12">
            <a
              href="#"
              className="text-orange-600 font-semibold hover:text-orange-700"
            >
              Watch past recordings →
            </a>
          </div>

        </div>
      </section>

    </main>
  );
}

export default Webinars;
