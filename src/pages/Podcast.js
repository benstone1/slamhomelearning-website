import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';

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
    titleEs: 'Bienvenidos a From Classroom to Home',
    descriptionEs: 'En este breve episodio de introducción, cuento un poco sobre mi trayectoria, por qué creé From Classroom to Home y qué pueden esperar los oyentes del pódcast.',
    youtubeUrl: 'https://m.youtube.com/watch?v=uB2FPQjD3Pw&ra=m'
  },
  {
    number: '01',
    title: "Understanding Your Child's Reading Progress",
    description: "How can you tell whether your child is on track with reading? I talk with Alexandra Needle, a Reading Specialist and Curriculum Designer with McGraw Hill Publishing, about how reading typically develops from kindergarten through second grade.",
    titleEs: 'Cómo entender el progreso de su hijo en la lectura',
    descriptionEs: '¿Cómo saber si su hijo va bien en la lectura? Converso con Alexandra Needle, especialista en lectura y diseñadora de currículos de la editorial McGraw Hill, sobre cómo se desarrolla normalmente la lectura de kínder a segundo grado.',
    youtubeUrl: 'https://m.youtube.com/watch?v=ZHWyK8Tt9ng&ra=m'
  },
  {
    number: '02',
    title: 'Helping Children Become Independent Learners',
    description: "What do unpacking a backpack, organizing a desk, and working through a difficult task have to do with being ready to learn? I’m joined by Allie Richardson, a veteran teacher with 14 years of experience, to talk about what independence looks like in kindergarten through second grade, why productive struggle is an important part of learning, and how parents can build these essential skills at home.",
    titleEs: 'Cómo ayudar a los niños a aprender con independencia',
    descriptionEs: '¿Qué tienen que ver vaciar la mochila, organizar el pupitre y esforzarse con una tarea difícil con estar listo para aprender? Me acompaña Allie Richardson, maestra con 14 años de experiencia, para hablar de cómo es la independencia de kínder a segundo grado, por qué esforzarse ante un reto es una parte importante del aprendizaje y cómo los padres pueden desarrollar estas habilidades esenciales en casa.',
    youtubeUrl: 'https://www.youtube.com/watch?v=LuRfeNA6oJo'
  },
  {
    number: '03',
    title: 'Building Math Skills by Playing Games',
    description: 'Can playing games really help your child become stronger in math? I chat with Christine Chapuis, School-Based Mathematics Coach and Elementary Math Specialist, about how games support math learning in K-2 classrooms and how families can play simple games to build math skills at home.',
    titleEs: 'Desarrollar las matemáticas jugando',
    descriptionEs: '¿De verdad jugar puede ayudar a su hijo a mejorar en matemáticas? Converso con Christine Chapuis, coach de matemáticas escolar y especialista en matemáticas de primaria, sobre cómo los juegos apoyan el aprendizaje de las matemáticas en los salones de kínder a segundo grado y cómo las familias pueden jugar juegos sencillos para desarrollar habilidades matemáticas en casa.',
    youtubeUrl: 'https://www.youtube.com/watch?v=qIhtxf7EI4w'
  },
  {
    number: '04',
    title: 'Helping Your Child with Friendships',
    description: 'How do children learn to build friendships in the early elementary years? In this episode, I speak with Katy Boucher, a certified school counselor and founder of The Accord School, about how children develop friendship skills and how teachers and parents can support them.',
    titleEs: 'Cómo ayudar a su hijo con las amistades',
    descriptionEs: '¿Cómo aprenden los niños a hacer amigos en los primeros años de primaria? En este episodio hablo con Katy Boucher, consejera escolar certificada y fundadora de The Accord School, sobre cómo los niños desarrollan las habilidades para hacer amistades y cómo los maestros y los padres pueden apoyarlos.',
    youtubeUrl: 'https://www.youtube.com/watch?v=u1SqMVtTEm4'
  },
  {
    number: '05',
    title: 'Why Independent Reading Matters',
    description: 'What happens when children have time to put their reading skills into practice on their own? I’m joined by veteran first grade teacher Serina Sota to talk about independent reading in K–2, how children choose books, the value of rereading, and ways parents can encourage independent reading at home.',
    titleEs: 'Por qué es importante la lectura independiente',
    descriptionEs: '¿Qué pasa cuando los niños tienen tiempo para poner en práctica por su cuenta lo que saben de lectura? Me acompaña Serina Sota, maestra de primer grado con muchos años de experiencia, para hablar de la lectura independiente de kínder a segundo grado, cómo eligen los niños sus libros, el valor de releer y maneras en que los padres pueden fomentar la lectura independiente en casa.',
    youtubeUrl: 'https://www.youtube.com/watch?v=M2bK4KbSORo'
  },
  {
    number: '06',
    title: 'Understanding the Value of Play',
    description: 'How does play support children’s learning? In this episode, I’m joined by Jesse Ilhardt, co-founder and executive director of VOCEL, to discuss what research tells us about play, how play-based learning can be incorporated into classrooms, and ways parents can encourage meaningful play at home.',
    titleEs: 'El valor del juego',
    descriptionEs: '¿Cómo apoya el juego el aprendizaje de los niños? En este episodio me acompaña Jesse Ilhardt, cofundador y director ejecutivo de VOCEL, para conversar sobre lo que dice la investigación acerca del juego, cómo se puede incorporar el aprendizaje basado en el juego en los salones y maneras en que los padres pueden fomentar un juego significativo en casa.',
    youtubeUrl: 'https://www.youtube.com/watch?v=mBl-VGr7FOE'
  },
  {
    number: '07',
    title: 'Understanding How Math is Taught Today',
    description: 'Have you ever looked at your child’s math work and wondered why they’re solving problems differently than you did in school? In this episode, I talk with K-5 Instructional Math Coach Michael Rosenblum about how math is being taught in today’s classrooms and how parents can support their child at home.',
    titleEs: 'Cómo se enseñan las matemáticas hoy',
    descriptionEs: '¿Alguna vez ha mirado la tarea de matemáticas de su hijo y se ha preguntado por qué resuelve los problemas de otra manera que usted en la escuela? En este episodio hablo con Michael Rosenblum, coach de enseñanza de matemáticas de kínder a quinto grado, sobre cómo se enseñan las matemáticas en los salones de hoy y cómo los padres pueden apoyar a su hijo en casa.',
    youtubeUrl: 'https://www.youtube.com/watch?v=Ntsl17h7hYE'
  },
  {
    number: '08',
    title: 'Why Classroom Routines Matter',
    description: 'Have you ever thought about the role classroom routines play in your child’s learning? In this episode, I speak with veteran first grade teacher Paige Passman about how classroom routines help children become more independent and feel comfortable taking academic risks, and share ways parents can make mornings at home a little easier.',
    titleEs: 'Por qué importan las rutinas en el salón de clases',
    descriptionEs: '¿Alguna vez ha pensado en el papel que tienen las rutinas del salón en el aprendizaje de su hijo? En este episodio hablo con Paige Passman, maestra de primer grado con muchos años de experiencia, sobre cómo las rutinas del salón ayudan a los niños a ser más independientes y a sentirse cómodos al tomar riesgos académicos, y compartimos maneras en que los padres pueden hacer que las mañanas en casa sean un poco más fáciles.',
    youtubeUrl: 'https://www.youtube.com/watch?v=e3SzY1wh24c'
  },
  {
    number: '09',
    title: 'Exploring Overlooked Skills Needed for Learning',
    description: 'What do handwriting, sitting at a desk and navigating a busy lunchroom have in common? In this episode, I’m talking with Dr. Rebecca Schatz, a pediatric occupational therapist, about the important role visual motor skills and sensory processing play in a child’s school day and ways parents can help strengthen these skills at home.',
    titleEs: 'Habilidades para aprender que a menudo pasan desapercibidas',
    descriptionEs: '¿Qué tienen en común escribir a mano, estar sentado en un pupitre y desenvolverse en un comedor escolar lleno de gente? En este episodio hablo con la Dra. Rebecca Schatz, terapeuta ocupacional pediátrica, sobre el importante papel que tienen las habilidades visomotoras y el procesamiento sensorial en el día escolar de un niño, y sobre maneras en que los padres pueden ayudar a fortalecer estas habilidades en casa.',
    youtubeUrl: 'https://www.youtube.com/watch?v=OZuWY1CH8l4'
  }
];

function Podcast() {
  const { lang, t } = useLanguage();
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
              {t('podcast.kicker')}
            </p>
            <h1 className="mb-6 text-4xl font-bold leading-tight sm:text-6xl">
              {t('podcast.titleFrom')} <span className="text-red-600">{t('podcast.titleClassroom')}</span> {t('podcast.titleTo')} <span className="text-sky-600">{t('podcast.titleHome')}</span>
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-sky-700 sm:text-xl">
              {t('podcast.tagline')}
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
              alt={t('podcast.imageAlt')} 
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
            {t('podcast.about.title')}
          </h2>
          <p className="text-lg leading-relaxed text-gray-700">
            {t('podcast.about.p1')}
          </p>
          <p className="mt-5 text-lg leading-relaxed text-gray-700">
            {t('podcast.about.p2')}
          </p>
          {t('podcast.inEnglish') && (
            <p className="mt-5 text-lg font-semibold leading-relaxed text-sky-700">
              {t('podcast.inEnglish')}
            </p>
          )}
        </motion.div>

        <div className="mb-12 border-y border-gray-200 py-8">
          <div className="mb-6">
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-sky-600">
              {t('podcast.listenNow')}
            </p>
            <h2 className="text-3xl font-bold text-gray-900">
              {t('podcast.find')}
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
                  <p className="text-sm text-gray-600">{t(`podcast.platform.${platform.name}`)}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-sky-600">
            {t('podcast.episodes')}
          </p>
          <h2 className="mb-7 text-3xl font-bold text-gray-900">
            {t('podcast.episodesHeading')}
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
                      {lang === 'es' && episode.titleEs ? episode.titleEs : episode.title}
                    </h3>
                    {lang === 'es' && episode.titleEs && (
                      <p lang="en" className="-mt-2 mb-3 text-sm italic text-gray-500">
                        {episode.title}
                      </p>
                    )}
                    <p className="leading-relaxed text-gray-700">
                      {lang === 'es' && episode.descriptionEs ? episode.descriptionEs : episode.description}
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
                        {t('podcast.watch')}
                      </a>
                    ) : (
                      <p className="mt-5 inline-block border border-gray-300 px-4 py-2 font-bold text-gray-500">
                        {t('podcast.comingSoon')}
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
