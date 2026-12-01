import React from 'react';
import { motion } from 'framer-motion';

const platforms = [
  { 
    name: 'Spotify', 
    detail: 'Listen on Spotify', 
    url: 'https://open.spotify.com/show/0347598USjVejZUHlzQ8Tv' 
  },
  { 
    name: 'YouTube', 
    detail: 'Watch the video podcast', 
    url: 'https://www.youtube.com/@SLAMhomelearning/podcasts' 
  },
  { 
    name: 'Apple Podcasts', 
    detail: 'Listen on Apple Podcasts', 
    url: 'https://podcasts.apple.com/us/podcast/from-classroom-to-home/id6801576297' 
  }
];

const episodes = [
  {
    number: '00',
    title: 'Welcome to From Classroom to Home',
    description: 'In this short introductory episode, I share a little about my background, why I created From Classroom to Home, and what listeners can expect from the podcast.',
    youtubeUrl: 'https://m.youtube.com/watch?v=uB2FPQjD3Pw&ra=m'
  },
  {
    number: '01',
    title: "Understanding Your Child's Reading Progress",
    description: "How can you tell whether your child is on track with reading? I talk with Alexandra Needle, a Reading Specialist and Curriculum Designer with McGraw Hill Publishing, about how reading typically develops from kindergarten through second grade.",
    youtubeUrl: 'https://m.youtube.com/watch?v=ZHWyK8Tt9ng&ra=m'
  },
  {
    number: '02',
    title: 'Helping Children Become Independent Learners',
    description: "What do unpacking a backpack, organizing a desk, and working through a difficult task have to do with being ready to learn? I’m joined by Allie Richardson, a veteran teacher with 14 years of experience, to talk about what independence looks like in kindergarten through second grade, why productive struggle is an important part of learning, and how parents can build these essential skills at home.",
    youtubeUrl: 'https://www.youtube.com/watch?v=LuRfeNA6oJo'
  },
  {
    number: '03',
    title: 'Building Math Skills by Playing Games',
    description: 'Can playing games really help your child become stronger in math? I chat with Christine Chapuis, School-Based Mathematics Coach and Elementary Math Specialist, about how games support math learning in K-2 classrooms and how families can play simple games to build math skills at home.',
    youtubeUrl: 'https://www.youtube.com/watch?v=qIhtxf7EI4w'
  },
  {
    number: '04',
    title: 'Helping Your Child with Friendships',
    description: 'How do children learn to build friendships in the early elementary years? In this episode, I speak with Katy Boucher, a certified school counselor and founder of The Accord School, about how children develop friendship skills and how teachers and parents can support them.',
    youtubeUrl: 'https://www.youtube.com/watch?v=u1SqMVtTEm4'
  },
  {
    number: '05',
    title: 'Why Independent Reading Matters',
    description: 'What happens when children have time to put their reading skills into practice on their own? I’m joined by veteran first grade teacher Serina Sota to talk about independent reading in K–2, how children choose books, the value of rereading, and ways parents can encourage independent reading at home.',
    youtubeUrl: 'https://www.youtube.com/watch?v=M2bK4KbSORo'
  },
  {
    number: '06',
    title: 'Understanding the Value of Play',
    description: 'How does play support children’s learning? In this episode, I’m joined by Jesse Ilhardt, co-founder and executive director of VOCEL, to discuss what research tells us about play, how play-based learning can be incorporated into classrooms, and ways parents can encourage meaningful play at home.',
    youtubeUrl: 'https://www.youtube.com/watch?v=mBl-VGr7FOE'
  },
  {
    number: '07',
    title: 'Understanding How Math is Taught Today',
    description: 'Have you ever looked at your child’s math work and wondered why they’re solving problems differently than you did in school? In this episode, I talk with K-5 Instructional Math Coach Michael Rosenblum about how math is being taught in today’s classrooms and how parents can support their child at home.',
    youtubeUrl: 'https://www.youtube.com/watch?v=Ntsl17h7hYE'
  },
  {
    number: '08',
    title: 'Why Classroom Routines Matter',
    description: 'Have you ever thought about the role classroom routines play in your child’s learning? In this episode, I speak with veteran first grade teacher Paige Passman about how classroom routines help children become more independent and feel comfortable taking academic risks, and share ways parents can make mornings at home a little easier.',
    youtubeUrl: 'https://www.youtube.com/watch?v=e3SzY1wh24c'
  }
];

function Podcast() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-emerald-50 text-gray-900">
      <section className="relative overflow-hidden border-b border-gray-200 bg-white/75">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.2fr_0.8fr] md:py-20">
          <motion.div 
            initial={{ opacity: 0, y: 18 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6 }}
          >
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-sky-600">
              A SLAM podcast
            </p>
            <h1 className="mb-6 text-4xl font-bold leading-tight sm:text-6xl">
              From <span className="text-red-600">Classroom</span> to <span className="text-sky-600">Home</span>
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-sky-700 sm:text-xl">
              Learn more about your child&apos;s learning and school experience through conversations with experts.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ duration: 0.6, delay: 0.15 }} 
            className="flex justify-center md:justify-end"
          >
            <img 
              src="/images/Podcast%20Backpack%20Image.png" 
              alt="Backpack with books and snacks for learning at home" 
              className="h-auto w-full max-w-sm object-contain" 
            />
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <motion.div 
          initial={{ opacity: 0, y: 18 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.5, delay: 0.2 }} 
          className="mb-12"
        >
          <h2 className="mb-5 text-3xl font-bold text-sky-700">
            About From Classroom to Home
          </h2>
          <p className="text-lg leading-relaxed text-gray-700">
            From Classroom to Home is a SLAM podcast for parents of children in kindergarten through second grade.
          </p>
          <p className="mt-5 text-lg leading-relaxed text-gray-700">
            In each episode, I talk with an expert guest about an important part of your child&apos;s school experience. Together, we&apos;ll explore what is happening in the classroom and share practical ideas for supporting learning at home.
          </p>
        </motion.div>

        <div className="mb-12 border-y border-gray-200 py-8">
          <div className="mb-6">
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-sky-600">
              Listen now
            </p>
            <h2 className="text-3xl font-bold text-gray-900">
              Find the podcast
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {platforms.map((platform) => (
              <a 
                key={platform.name} 
                href={platform.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center justify-between gap-4 border border-gray-200 bg-white p-4 shadow-sm transition-all hover:shadow-md hover:border-sky-300 cursor-pointer"
              >
                <div>
                  <p className="font-bold text-gray-900">{platform.name}</p>
                  <p className="text-sm text-gray-600">{platform.detail}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-sky-600">
            Episodes
          </p>
          <h2 className="mb-7 text-3xl font-bold text-gray-900">
            Conversations to support learning at home
          </h2>
          <div className="space-y-5">
            {episodes.map((episode) => (
              <motion.article 
                key={episode.number} 
                initial={{ opacity: 0, y: 16 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true, amount: 0.2 }} 
                transition={{ duration: 0.45 }} 
                className="border border-gray-200 bg-white p-6 shadow-md sm:p-8"
              >
                <div className="flex gap-5">
                  <span className="text-3xl font-bold text-sky-600">
                    {episode.number}
                  </span>
                  <div>
                    <h3 className="mb-3 text-xl font-bold text-gray-900">
                      {episode.title}
                    </h3>
                    <p className="leading-relaxed text-gray-700">
                      {episode.description}
                    </p>
                    
                    {episode.points && (
                      <ul className="mt-5 space-y-3 text-gray-700">
                        {episode.points.map((point) => (
                          <li key={point} className="flex gap-3">
                            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    )}

                    {episode.youtubeUrl ? (
                      <a 
                        href={episode.youtubeUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="mt-5 inline-block border border-sky-600 px-4 py-2 font-bold text-sky-700 transition-colors hover:bg-sky-600 hover:text-white"
                      >
                        Watch on YouTube
                      </a>
                    ) : (
                      <p className="mt-5 inline-block border border-gray-300 px-4 py-2 font-bold text-gray-500">
                        Coming soon
                      </p>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Podcast;
