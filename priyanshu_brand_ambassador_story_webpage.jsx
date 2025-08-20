import React from "react";
import { motion } from "framer-motion";

// Default export React component — single file page ready to drop into a React app
// TailwindCSS classes are used for styling (no import required in the canvas preview)

export default function BrandAmbassadorPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-100 text-gray-900 antialiased">
      {/* NAV */}
      <nav className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-indigo-600 flex items-center justify-center shadow-lg text-white font-bold">PC</div>
          <div>
            <h1 className="text-lg font-semibold">Priyanshu Kumar</h1>
            <p className="text-xs text-gray-500">Brand Ambassador • BCA (2023–26)</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <a href="#story" className="text-sm hover:text-indigo-600">My Journey</a>
          <a href="#impact" className="text-sm hover:text-indigo-600">Impact</a>
          <a href="#gallery" className="text-sm hover:text-indigo-600">Gallery</a>
          <a href="#contact" className="text-sm bg-indigo-600 text-white px-4 py-2 rounded-lg shadow">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <header className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold leading-tight">
            My Brand Ambassador Journey — Growth, <span className="text-indigo-600">Confidence</span>, Impact
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mt-6 text-gray-600 max-w-xl">
            From shy classroom corners to addressing a thousand+ visitors at Career Mahakumbh — this is
            the story of how a single internship changed my communication, leadership and career focus. Read
            the timeline, see the highlights, and learn what I took away from the experience.
          </motion.p>

          <div className="mt-8 flex gap-4">
            <a href="#story" className="inline-flex items-center gap-2 px-5 py-3 bg-indigo-600 text-white rounded-md shadow hover:scale-[1.02]">Read my story</a>
            <a href="#contact" className="inline-flex items-center gap-2 px-5 py-3 border border-gray-200 rounded-md hover:bg-gray-50">Hire / Contact</a>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 max-w-md">
            <div className="p-4 bg-white rounded-xl shadow">
              <p className="text-xs text-gray-500">Events handled</p>
              <p className="text-2xl font-semibold">Career Mahakumbh</p>
            </div>
            <div className="p-4 bg-white rounded-xl shadow">
              <p className="text-xs text-gray-500">People reached</p>
              <p className="text-2xl font-semibold">1000+</p>
            </div>
          </div>
        </div>

        {/* Visual card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="relative">
          <div className="rounded-2xl bg-white shadow-2xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder"
              alt="campus tour" className="w-full h-64 object-cover" />

            <div className="p-6">
              <h3 className="font-bold text-xl">Campus Tours & Counselling</h3>
              <p className="text-sm text-gray-500 mt-2">Guided prospective students on-campus, helped them feel welcome, and offered career counselling during events.</p>
              <div className="mt-4 flex gap-2">
                <span className="text-xs px-3 py-1 bg-indigo-50 rounded-full">Communication</span>
                <span className="text-xs px-3 py-1 bg-indigo-50 rounded-full">Counselling</span>
                <span className="text-xs px-3 py-1 bg-indigo-50 rounded-full">Leadership</span>
              </div>
            </div>
          </div>

          <div className="absolute -left-6 -bottom-6 w-40 h-40 rounded-xl bg-gradient-to-tr from-indigo-500 to-indigo-300 opacity-90 transform rotate-6 shadow-lg flex items-center justify-center text-white font-semibold">PR</div>
        </motion.div>
      </header>

      {/* STORY / TIMELINE */}
      <section id="story" className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold">My Story — The Full Journey</h2>
        <p className="mt-3 text-gray-600 max-w-3xl">Below is a detailed and honest timeline of how the Brand Ambassador initiative changed my college life, skills, and goals.</p>

        <div className="mt-8 space-y-6">
          {/* TIMELINE ITEM */}
          <motion.div className="p-6 bg-white rounded-xl shadow flex gap-6" whileHover={{ y: -4 }}>
            <div className="w-16 h-16 rounded-lg bg-indigo-50 flex items-center justify-center font-bold text-indigo-600">1</div>
            <div>
              <h3 className="font-semibold">First Call — June/July (Year)</h3>
              <p className="text-gray-600 mt-2">I heard about the Brand Ambassador role in our community group when I needed to pay rent. I had doubts, fears about the interview, and a small social circle — but I applied and got selected.</p>
            </div>
          </motion.div>

          <motion.div className="p-6 bg-white rounded-xl shadow flex gap-6" whileHover={{ y: -4 }}>
            <div className="w-16 h-16 rounded-lg bg-indigo-50 flex items-center justify-center font-bold text-indigo-600">2</div>
            <div>
              <h3 className="font-semibold">Learning to Speak — Cold Calls & Tours</h3>
              <p className="text-gray-600 mt-2">I made over a thousand calls, convinced prospective students, and gave campus tours. This taught me to speak confidently on phone and in-person, and to guide and reassure visitors.</p>
            </div>
          </motion.div>

          <motion.div className="p-6 bg-white rounded-xl shadow flex gap-6" whileHover={{ y: -4 }}>
            <div className="w-16 h-16 rounded-lg bg-indigo-50 flex items-center justify-center font-bold text-indigo-600">3</div>
            <div>
              <h3 className="font-semibold">Rewards & Recognition</h3>
              <p className="text-gray-600 mt-2">I delivered my best performance and received incentive for my hard work. I also built friendships and mentorship bonds, especially with counsellor Punam Ma'am who supported and guided me.</p>
            </div>
          </motion.div>

          <motion.div className="p-6 bg-white rounded-xl shadow flex gap-6" whileHover={{ y: -4 }}>
            <div className="w-16 h-16 rounded-lg bg-indigo-50 flex items-center justify-center font-bold text-indigo-600">4</div>
            <div>
              <h3 className="font-semibold">This Year — Leadership & Career Mahakumbh</h3>
              <p className="text-gray-600 mt-2">I returned to the internship with more confidence and handled 1000+ attendees at Career Mahakumbh, provided career counselling, and represented the college in front of senior staff and the director.</p>
            </div>
          </motion.div>

          <motion.div className="p-6 bg-white rounded-xl shadow flex gap-6" whileHover={{ y: -4 }}>
            <div className="w-16 h-16 rounded-lg bg-indigo-50 flex items-center justify-center font-bold text-indigo-600">5</div>
            <div>
              <h3 className="font-semibold">Decision to Focus on Placements</h3>
              <p className="text-gray-600 mt-2">As a final-year BCA student (2023–26) with limited time and extra tutoring responsibilities, I chose to step back temporarily from the internship to prepare for interviews and strengthen my coding skills.</p>
            </div>
          </motion.div>

          <motion.div className="p-6 bg-white rounded-xl shadow flex gap-6" whileHover={{ y: -4 }}>
            <div className="w-16 h-16 rounded-lg bg-indigo-50 flex items-center justify-center font-bold text-indigo-600">6</div>
            <div>
              <h3 className="font-semibold">Where I Am Now</h3>
              <p className="text-gray-600 mt-2">I can confidently start conversations, make friends across batches, and speak to strangers without fear. My communication and confidence have improved drastically — and the experience shaped who I am today.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* IMPACT and SKILLS */}
      <section id="impact" className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold">Impact & Key Learnings</h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white rounded-xl shadow">
            <h4 className="font-semibold">Communication</h4>
            <p className="text-gray-600 mt-2">Cold-calling 1000+ people and doing face-to-face campus tours sharpened my persuasion, clarity, and listening skills.</p>
          </div>

          <div className="p-6 bg-white rounded-xl shadow">
            <h4 className="font-semibold">Leadership & Resilience</h4>
            <p className="text-gray-600 mt-2">Handling large events and counselling students taught me decision-making, patience, and owning tasks end-to-end.</p>
          </div>

          <div className="p-6 bg-white rounded-xl shadow">
            <h4 className="font-semibold">Career Focus</h4>
            <p className="text-gray-600 mt-2">I learned when to prioritise — stepping back to prepare for placements was a tough but strategic decision for my future.</p>
          </div>
        </div>

        <div className="mt-8 bg-indigo-600 text-white p-6 rounded-xl flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold">Numbers that tell the story</h3>
            <p className="mt-2 text-indigo-100">1,000+ calls • 1,000+ event attendees • 2 years of growth • 1 incentive rewarded</p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-extrabold">Confidence ↑</p>
            <p className="text-sm">Communication ↑ Leadership ↑</p>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold">Gallery & Memories</h2>
        <p className="mt-3 text-gray-600">Snapshots from campus tours, events, and team moments.</p>

        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1,2,3,4].map(i => (
            <motion.div key={i} whileHover={{ scale: 1.03 }} className="rounded-xl overflow-hidden shadow bg-white">
              <img src={`https://source.unsplash.com/collection/190727/800x600?sig=${i}`} alt={`gallery-${i}`} className="w-full h-40 object-cover" />
              <div className="p-3">
                <p className="text-sm font-semibold">Event #{i}</p>
                <p className="text-xs text-gray-500 mt-1">Campus tour & counselling snapshots</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold">Mentors & Friends</h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white rounded-xl shadow">
            <p className="italic">"Priyanshu changed so much in a year — calm, confident and always ready to help."</p>
            <p className="mt-4 font-semibold">— Punam Ma'am (Counsellor)</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow">
            <p className="italic">"Reliable and hardworking — an asset to our events and the counselling team."</p>
            <p className="mt-4 font-semibold">— Senior Counsellor</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow">
            <p className="italic">"Great listener and communicator; students felt comfortable with him."</p>
            <p className="mt-4 font-semibold">— Event Coordinator</p>
          </div>
        </div>
      </section>

      {/* CONTACT & FOOTER */}
      <footer id="contact" className="bg-white border-t mt-12">
        <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-2xl font-bold">Let’s connect</h3>
            <p className="mt-2 text-gray-600">If you'd like help with campus tours, events, or career guidance — reach out.</p>

            <div className="mt-4">
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-semibold">priyanshu.kumar@example.com</p>

              <p className="text-sm text-gray-500 mt-4">Phone</p>
              <p className="font-semibold">7549874579</p>
            </div>
          </div>

          <div className="p-6 bg-gradient-to-r from-indigo-50 to-white rounded-xl">
            <h4 className="font-semibold">Quick note</h4>
            <p className="text-gray-600 mt-2">I stepped back from the internship to prioritise my final-year placements and coding practice — but I remain available for important events and mentoring.</p>

            <div className="mt-6">
              <a className="inline-block px-4 py-2 bg-indigo-600 text-white rounded-md shadow" href="#">Download Story (PDF)</a>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 py-6 text-sm text-gray-500">© {new Date().getFullYear()} Priyanshu Kumar — Brand Ambassador Journey</div>
      </footer>
    </div>
  );
}
