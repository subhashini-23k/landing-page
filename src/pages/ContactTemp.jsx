
import { useState } from "react";
import { Mail, Phone, Users } from "lucide-react";

export default function ContactTemp() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    enquiry: "Enrolling in a course",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been received.");

    setFormData({
      name: "",
      email: "",
      enquiry: "Enrolling in a course",
      message: "",
    });
  };

  return (
    <main className="bg-[#f7f5f0] text-[#191919]">

      {/* CONTACT SECTION */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 py-16 md:py-24">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* LEFT side */}
          <div className="pt-2">

            <p className="text-orange-700 font-semibold text-sm mb-7">
              // contact
            </p>

            <h1 className="text-5xl md:text-6xl lg:text-6xl font-bold leading-[1.08] tracking-tight mb-7">
              Let's talk about
              <br />
              your next step.
            </h1>

            <p className="text-gray-600 text-lg leading-8 max-w-xl mb-10">
              Course questions, college sessions, or joining the
              community — send a message and we'll reply within
              [RESPONSE TIME].
            </p>

            
            <div className="bg-white border border-[#e5e2dc] rounded-2xl p-6 flex items-center gap-5 mb-4 max-w-xl">

              <Mail className="text-[#c7470b] shrink-0" size={24} />

              <div>
                <p className="text-gray-500 text-sm mb-1">
                  Email
                </p>

                <p className="font-semibold text-lg">
                  [hello@yourdomain.com]
                </p>
              </div>

            </div>

           
            <div className="bg-white border border-[#e5e2dc] rounded-2xl p-6 flex items-center gap-5 mb-4 max-w-xl">

              <Phone className="text-[#c7470b] shrink-0" size={24} />

              <div>
                <p className="text-gray-500 text-sm mb-1">
                  Phone
                </p>

                <p className="font-semibold text-lg">
                  [PHONE NUMBER]
                </p>
              </div>

            </div>

            {/* COMMUNITY CARD */}
            <div className="bg-white border border-[#e5e2dc] rounded-2xl p-6 flex items-center gap-5 max-w-xl">

              <Users className="text-[#c7470b] shrink-0" size={24} />

              <div>
                <p className="text-gray-500 text-sm mb-1">
                  Community
                </p>

                <a
                  href="#"
                  className="font-semibold text-lg text-[#c7470b] hover:underline"
                >
                  Join the student group
                </a>
              </div>

            </div>

          </div>

          {/* RIGHT  */}
          <div className="bg-white border border-[#e5e2dc] rounded-[24px] p-7 md:p-10 shadow-sm">

            <h2 className="text-3xl font-bold mb-7">
              Send a message
            </h2>

            <form onSubmit={handleSubmit}>

              {/* NAME AND EMAIL */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="w-full border border-[#d8d6d1] rounded-xl px-4 py-4 outline-none focus:border-[#c7470b] text-base"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className="w-full border border-[#d8d6d1] rounded-xl px-4 py-4 outline-none focus:border-[#c7470b] text-base"
                  />
                </div>

              </div>

              {/* ENQUIRY */}
              <div className="mb-5">

                <label className="block text-sm font-semibold mb-2">
                  I'm reaching out about
                </label>

                <select
                  name="enquiry"
                  value={formData.enquiry}
                  onChange={handleChange}
                  className="w-full border border-[#d8d6d1] rounded-xl px-4 py-4 outline-none focus:border-[#c7470b] bg-white text-base"
                >
                  <option>Enrolling in a course</option>
                  <option>A session at my college</option>
                  <option>Joining the community</option>
                  <option>Mentorship</option>
                  <option>Other enquiry</option>
                </select>

              </div>

              {/* MESSAGE */}
              <div className="mb-6">

                <label className="block text-sm font-semibold mb-2">
                  Message
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us a little about what you need"
                  rows="5"
                  required
                  className="w-full border border-[#d8d6d1] rounded-xl px-4 py-4 outline-none focus:border-[#c7470b] resize-y text-base"
                />

              </div>

              
              <button
                type="submit"
                className="w-full bg-[#191919] text-white rounded-full py-5 px-7 font-semibold text-lg hover:bg-[#c7470b] transition duration-300"
              >
                Send message
              </button>

            </form>

          </div>

        </div>

      </section>

      {/* QUICK ANSWERS SECTION */}
      <section className="bg-[#eeeae1] py-20 md:py-24">

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">

          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Quick answers
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* CARD 1 */}
            <div className="bg-white border border-[#e5e2dc] rounded-2xl p-7 md:p-8 min-h-[175px]">

              <h3 className="text-xl font-bold mb-4">
                Do I need prior coding experience?
              </h3>

              <p className="text-gray-600 text-base leading-7">
                No — courses start from fundamentals and
                build up through projects.
              </p>

            </div>

            
            <div className="bg-white border border-[#e5e2dc] rounded-2xl p-7 md:p-8 min-h-[175px]">

              <h3 className="text-xl font-bold mb-4">
                Are sessions live or recorded?
              </h3>

              <p className="text-gray-600 text-base leading-7">
                [Live / recorded / both] — notes and slides
                are shared after every session.
              </p>

            </div>

            {/* CARD 3 */}
            <div className="bg-white border border-[#e5e2dc] rounded-2xl p-7 md:p-8 min-h-[175px]">

              <h3 className="text-xl font-bold mb-4">
                Can you run a session at our college?
              </h3>

              <p className="text-gray-600 text-base leading-7">
                Yes — choose "A session at my college" in
                the form above.
              </p>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}
