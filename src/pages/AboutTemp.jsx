
function About() {
    const beliefs = [
        {

            title: "Concepts before jargon",
            description:
                "Plain explanations so the idea clicks first, then the terminology.",
        },
        {

            title: "Build, don't just watch",
            description:
                "Projects over theory — every topic ends in something that runs.",
        },
        {

            title: "Skills need visibility",
            description:
                "Resume, LinkedIn and interview prep are part of the course, not an afterthought.",
        },
    ];

    const partners = ["[Partner 1]", "[Partner 2]", "[Partner 3]", "[Partner 4]"];

    return (
        <main className="bg-[#f8f6f0] text-gray-900">
            {/* Hero section */}
            <section className="px-6 md:px-16 py-20">
                <div className="max-w-7xl mx-auto">
                    <p className="text-orange-700 font-semibold text-sm mb-6">
            // about
                    </p>

                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-8">
                                Code is easier when someone explains it clearly.
                            </h1>

                            <p className="text-gray-600 text-lg leading-8 max-w-xl">
                                DevPath Academy started with a simple idea: students shouldn't
                                have to fight confusing jargon before they can learn the logic.
                                So every lesson starts with the "why", then the code.
                            </p>
                        </div>

                        <div className="bg-[#eee9df] rounded-3xl min-h-[320px] md:min-h-[400px] flex items-center justify-center border border-gray-200">
                            <div className="text-center">

                                <p className="text-gray-500 text-sm">[YOUR PHOTO]</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Teacher */}
            <section className="px-6 md:px-16 py-16 bg-black">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <p className="text-orange-600 text-sm font-semibold mb-4">
                            THE TEACHER
                        </p>

                        <h2 className="text-white text-3xl md:text-4xl font-bold mb-5">
                            [Instructor Name]
                        </h2>

                        <p className="text-gray-300 text-lg leading-8 mb-7">
                            [Role] at [Company]. A working full-stack developer who teaches
                            what the industry actually uses.
                        </p>

                        <a
                            href="#"
                            className="inline-flex items-center gap-2 text-orange-600 font-semibold hover:text-orange-700"
                        >
                            Connect on LinkedIn →
                        </a>
                    </div>

                    <div className="space-y-6">
                        {[
                            ["NOW", "[Current role] · [Company]"],
                            ["BEFORE", "[Previous role] · [Company]"],
                            ["TEACHING", "[Training experience]"],
                            ["ALWAYS", "Founder · DevPath Academy"],
                        ].map((item) => (
                            <div
                                key={item[0]}
                                className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8 border-b border-gray-300 pb-5"
                            >
                                <p className="text-gray-500 text-xs font-bold tracking-widest sm:w-28">
                                    {item[0]}
                                </p>
                                <p className="text-gray-200 font-medium">{item[1]}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


            <section className="px-6 md:px-16 py-20">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold mb-12">
                        What we believe
                    </h2>

                    <div className="grid md:grid-cols-3 gap-6">
                        {beliefs.map((belief) => (
                            <div

                                className="bg-white border border-gray-400 rounded-2xl p-8"
                            >


                                <h3 className="text-xl font-bold mb-4">{belief.title}</h3>

                                <p className="text-gray-600 leading-7">
                                    {belief.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Partners section */}
            <section className="px-6 md:px-16 py-16 bg-white">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold mb-10">
                        Where we've taught
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                        {partners.map((partner) => (
                            <div
                                key={partner}
                                className="border border-gray-200 rounded-2xl p-8 text-center"
                            >
                                <h3 className="font-bold text-lg mb-2">{partner}</h3>
                                <p className="text-gray-500 text-sm">Campus session</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


            <section className="px-6 md:px-16 py-20">
                <div className="max-w-7xl mx-auto bg-white text-black rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div>
                        <p className="text-black text-sm font-semibold mb-4">
                            WORK WITH US
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Want a session at your college?
                        </h2>

                        <p className="text-gray-500">
                            Invite DevPath Academy for a campus session.
                        </p>
                    </div>

                    <a
                        href="/contact"
                        className="bg-black  text-white px-7 py-4 rounded-full font-semibold whitespace-nowrap"
                    >
                        Invite DevPath Academy →
                    </a>
                </div>
            </section>
        </main>
    );
}

export default About;

