import React from 'react';
import { motion } from "framer-motion";
import { useLanguage } from '../i18n/LanguageContext';

function About() {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-emerald-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white/70 border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: '#1E90D2' }}>
              {t('about.title')}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* About SLAM Section */}
      <section className="max-w-4xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 mb-12"
        >
          <h2 className="text-3xl font-bold mb-6" style={{ color: '#1E90D2' }}>{t('about.slam.title')}</h2>
          <div className="space-y-6 text-gray-700 leading-relaxed">
            <p>
              {t('about.slam.p1')}
            </p>
            <p>
              {t('about.slam.p2')}
            </p>
            <p>
              {t('about.slam.p3')}
            </p>
          </div>
        </motion.div>

        {/* About Jeannine Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 mb-12"
        >
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-shrink-0">
              <img
                src="/images/Jeannine_Cleary.jpg"
                alt="Jeannine Cleary"
                className="w-48 h-48 rounded-2xl object-cover shadow-lg"
              />
            </div>
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-6" style={{ color: '#1E90D2' }}>{t('about.jeannine.title')}</h2>
              <div className="space-y-6 text-gray-700 leading-relaxed">
            <p>
              {t('about.jeannine.p1')}
            </p>
            <p>
              {t('about.jeannine.p2')}
            </p>
            <p>
              {t('about.jeannine.p3')}
            </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* About Lisbeth Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100"
        >
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-shrink-0">
              <img
                src="/images/Lisbeth_Stone.jpg"
                alt="Lisbeth Stone"
                className="w-48 h-48 rounded-2xl object-cover shadow-lg"
              />
            </div>
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-6" style={{ color: '#1E90D2' }}>{t('about.lisbeth.title')}</h2>
              <div className="space-y-6 text-gray-700 leading-relaxed">
            <p>
              {t('about.lisbeth.p1')}
            </p>
            <p>
              {t('about.lisbeth.p2')}
            </p>
            <p>
              {t('about.lisbeth.p3')}
            </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 mt-12 text-center"
        >
          <h2 className="text-3xl font-bold mb-6" style={{ color: '#1E90D2' }}>{t('about.contact.title')}</h2>
          <p className="text-gray-700 mb-4 leading-relaxed">
            {t('about.contact.body')}
          </p>
          <a 
            href="mailto:hello@slamhomelearning.com"
            className="inline-flex items-center px-6 py-3 text-white rounded-xl hover:opacity-90 transition-opacity font-medium"
            style={{backgroundColor: '#F9281B'}}
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 7.89a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            hello@slamhomelearning.com
          </a>
        </motion.div>
      </section>
    </div>
  );
}

export default About;
