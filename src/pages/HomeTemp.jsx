
function Home() {
  return (
    <div className="bg-[#f7f5f0] text-[#191919]">


      <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

        <div>
          <p className="text-orange-700 font-semibold text-sm mb-6">
            // Learn To Code, Get Hired
          </p>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.08] tracking-tight mb-7">
            Learn to code the way you think. Get hired with a plan.
          </h1>

          <p className="text-gray-600 text-lg leading-8 mb-10 max-w-xl">
            Full-stack lessons, real projects and job-search coaching
            — taught by working developers for students and career switchers.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="/courses"
              className="bg-black text-white px-7 py-4 rounded-full font-semibold hover:bg-black transition"
            >
              Explore courses
            </a>

            <a
              href="/webinars"
              className="border border-black px-7 py-4 rounded-full font-semibold hover:bg-white transition"
            >
              Next free webinar
            </a>
          </div>
        </div>


        <div className="bg-[#171717] rounded-2xl shadow-xl overflow-hidden">

          <div className="bg-[#292929] px-5 py-4 flex gap-2 items-center">
            <span className="w-3 h-3 bg-red-500 rounded-full"></span>
            <span className="w-3 h-3 bg-yellow-400 rounded-full"></span>
            <span className="w-3 h-3 bg-green-500 rounded-full"></span>
            <span className="text-gray-400 text-sm ml-4">server.js</span>
          </div>

          <div className="p-7 md:p-10 font-mono text-sm leading-8 text-gray-300">
            <p className="text-gray-500">// Set up a simple Express server</p>
            <p><span className="text-purple-400">const</span> express = require('express');</p>
            <p><span className="text-purple-400">const</span> app = express();</p>
            <br />
            <p className="text-gray-500">// Respond when a request comes in</p>
            <p>app.get(<span className="text-green-400">'/'</span>, (req, res) =&gt; {'{'}</p>
            <p className="pl-6">res.send(<span className="text-green-400">'Hello, developer!'</span>);</p>
            <p>{'}'});</p>
            <br />
            <p>app.listen(3000);</p>
          </div>

        </div>
      </section>

      {/* partner */}
      <section className="border-y border-[#e5e2dc] py-8 px-6">
        <div className="max-w-[1440px] mx-auto flex   
         justify-between items-center text-gray-500">
          <span>Sessions held at</span>
          <span className="font-bold text-[#191919]">[Partner 1]</span>
          <span className="font-bold text-[#191919]">[Partner 2]</span>
          <span className="font-bold text-[#191919]">[Partner 3]</span>
          <span className="font-bold text-[#191919]">[Partner 4]</span>
          <span>+ online webinars</span>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 py-20 md:py-24">

        <div className="flex flex-wrap justify-between items-end gap-5 mb-12">
          <h2 className="text-4xl md:text-5xl font-bold max-w-xl">
            Four tracks, from first route to first offer.
          </h2>

          <a href="/courses" className="text-[#c7470b] font-semibold">
            See all courses
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">

          {[
            {
              number: "01 / BACKEND",
              title: "Node.js & Express",
              description: "Routing, middleware and REST APIs — basics to advanced, with bilingual notes."
            },
            {
              number: "02 / DATABASE",
              title: "MongoDB",
              description: "CRUD, operators, regex and aggregation, with query sheets and quizzes."
            },
            {
              number: "03 / FRONTEND",
              title: "React projects",
              description: "Build real apps step by step — starting with a Recipe Finder."
            },
            {
              number: "04 / CAREER",
              title: "Get hired",
              description: "ATS resumes, LinkedIn optimization, job-search strategy and interview prep."
            }
          ].map((track) => (
            <div
              key={track.number}
              className={`rounded-2xl p-7 hover:shadow-lg transition ${track.title === "Get hired"
                  ? "bg-[#191919] text-white"
                  : "bg-white border border-[#e5e2dc] text-[#191919]"
                }`}
            >
              <p className="text-[#c7470b] text-sm font-bold mb-6">
                {track.number}
              </p>

              <h3 className="text-2xl font-bold mb-4">
                {track.title}
              </h3>

              <p className={
                track.title === "Get hired"
                  ? "text-gray-300 leading-7"
                  : "text-gray-600 leading-7"
              }>
                {track.description}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* HOW LEARNING WORKS */}
      <section className="bg-[#eeeae1] py-20 md:py-24">

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">

          <h2 className="text-4xl md:text-5xl font-bold mb-14">
            How learning works here
          </h2>

          <div className="grid md:grid-cols-3 gap-10 md:gap-12">

            <div>
              <p className="text-[#c7470b] font-bold mb-6">STEP 01</p>
              <h3 className="text-2xl font-bold mb-4">
                Understand it in your language
              </h3>
              <p className="text-gray-600 leading-7">
                Concepts explained simply, with PPTs, notes and PDFs you keep.
              </p>
            </div>

            <div>
              <p className="text-[#c7470b] font-bold mb-6">STEP 02</p>
              <h3 className="text-2xl font-bold mb-4">
                Build something real
              </h3>
              <p className="text-gray-600 leading-7">
                Every module ends in a project you can push to GitHub and show recruiters.
              </p>
            </div>

            <div>
              <p className="text-[#c7470b] font-bold mb-6">STEP 03</p>
              <h3 className="text-2xl font-bold mb-4">
                Apply with a strategy
              </h3>
              <p className="text-gray-600 leading-7">
                Resume, LinkedIn and interview prep so your skills actually get seen.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* WEBINAR */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 py-20 md:py-24">

        <div className="bg-[#191919] text-white rounded-2xl p-8 md:p-16 flex flex-col md:flex-row justify-between items-center gap-10">
          <div>
            <p className="text-[#c7470b] text-sm font-bold mb-6">
              FREE LIVE WEBINAR · DATE & TIME
            </p>

            <h2 className="text-3xl md:text-5xl font-bold max-w-2xl mb-6">
              Freshers' hiring has changed. Here's how to build projects with AI.
            </h2>

            <p className="text-gray-600 leading-7">
              Problem-solving patterns, free LLMs and AI coding tools — what recruiters look for now.
            </p>
          </div>

          <a
            href="/webinars"
            className="bg-[#c7470b] text-white px-8 py-4 rounded-full font-semibold whitespace-nowrap hover:bg-[#a93c08] transition"
          >
            Reserve your seat
          </a>

        </div>
      </section>

      {/* COMMUNITY */}
      <section id="community" className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pb-20 md:pb-24">

        <div className="bg-white text-black rounded-2xl p-8 md:p-16 flex flex-col md:flex-row justify-between items-center gap-8">

          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-5">
              Learn alongside students in our community.
            </h2>

            <p className="text-gray-500 leading-7">
              Doubts, job leads, session updates and resources — all in one community group.
            </p>
          </div>

          <a
            href="#"
            className="bg-[#c7470b] text-white px-8 py-4 rounded-full font-semibold whitespace-nowrap hover:bg-[#a93c08] transition"
          >
            Join the group
          </a>

          <a
            href="#"
            className="bg-white text-black border-2 border-black px-8 py-4 rounded-full font-semibold whitespace-nowrap hover:bg-black hover:text-white transition"
          >
            Watch free lessons
          </a>

        </div>
      </section>

    </div>
  );
}

export default Home;
