
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { motion } from "framer-motion";
import { checkPDFExists } from '../utils/pdfChecker';
import { useLanguage } from '../i18n/LanguageContext';

// Helper function to extract YouTube video ID from URL
function getYouTubeVideoId(url) {
  if (!url) return null;
  const regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[7].length === 11) ? match[7] : null;
}

// YouTube embed component
function YouTubeEmbed({ videoId, title }) {
  if (!videoId) return null;
  
  return (
    <div className="relative w-full h-0 pb-[56.25%] rounded-xl overflow-hidden shadow-lg mb-6">
      <iframe
        className="absolute top-0 left-0 w-full h-full"
        src={`https://www.youtube.com/embed/${videoId}`}
        title={title || "Educational Video"}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
  );
}

function WorksheetDetail() {
  const location = useLocation();
  const navigate = useNavigate();
  const { t, worksheetTitle, videoTitle: translateVideoTitle, pdfUrl, isEnglishOnly } = useLanguage();
  const params = new URLSearchParams(location.search);
  const worksheet = {};
  for (const [key, value] of params.entries()) {
    worksheet[key] = value;
  }

  const [pdfExists, setPdfExists] = useState(null); // null = checking, true/false = result
  const [videoUrl, setVideoUrl] = useState(null);
  const [videoTitle, setVideoTitle] = useState(null);
  
  // Check if PDF exists when component loads
  useEffect(() => {
    if (worksheet.Filename && worksheet.Subject) {
      checkPDFExists(worksheet.Filename, worksheet.Subject)
        .then(exists => setPdfExists(exists))
        .catch(() => setPdfExists(false));
    } else {
      setPdfExists(false);
    }
  }, [worksheet.Filename, worksheet.Subject]);

  // Load video URL from video_links.csv
  useEffect(() => {
    if (worksheet['Video Title'] && worksheet['Video Title'] !== 'n/a' && worksheet['Video Title'].trim() !== '') {
      fetch(`/video_links.csv?v=${Date.now()}`)
        .then(res => res.text())
        .then(text => {
          const lines = text.split('\n').filter(line => line.trim());
          // "Video Title" may list several videos separated by "|"; show the first one found
          const wanted = worksheet['Video Title'].split('|').map(t => t.trim()).filter(Boolean);
          const links = {};
          for (let i = 1; i < lines.length; i++) {
            const values = lines[i].split(',');
            const title = values[0]?.trim();
            if (title) links[title] = values[1]?.trim();
          }
          const match = wanted.find(t => links[t]);
          if (match) {
            setVideoTitle(match);
            setVideoUrl(links[match]);
          }
        })
        .catch(error => {
          console.warn('Error loading video links:', error);
        });
    }
  }, [worksheet['Video Title']]);

  // Function to format grade levels using boolean fields
  const formatGradeLevel = (worksheet) => {
    const grades = [];
    if (worksheet.isKinder === 'TRUE') grades.push('K');
    if (worksheet.isFirst === 'TRUE') grades.push('1st');
    if (worksheet.isSecond === 'TRUE') grades.push('2nd');
    
    if (grades.length === 0) return '';
    if (grades.length === 1) return grades[0];
    return grades.join(', ');
  };

  // Function to handle back navigation with filter preservation
  const handleBackNavigation = () => {
    const subject = worksheet.returnSubject || worksheet.Subject;
    const params = new URLSearchParams();
    
    if (worksheet.returnGrade) params.set('grade', worksheet.returnGrade);
    if (worksheet.returnCategory) params.set('category', worksheet.returnCategory);
    
    const queryString = params.toString();
    const targetPath = `/${subject?.toLowerCase()}${queryString ? `?${queryString}` : ''}`;
    
    navigate(targetPath);
  };

  if (!worksheet.Filename) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-sky-50 to-emerald-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">📄</div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">{t('detail.notFound.title')}</h2>
          <p className="text-gray-600 mb-6">{t('detail.notFound.body')}</p>
          <Link 
            to="/" 
            className="inline-flex items-center px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
          >
            {t('detail.backHome')}
          </Link>
        </div>
      </div>
    );
  }

  const subject = worksheet['Subject'];
  const category = worksheet['Category'];
  const subjectLabel = t(`subject.${subject}`);
  const subjectInTitle = t(`subjectInTitle.${subject}`);
  const pdfFolder = subject ? subject.toLowerCase() : '';
  const englishOnly = isEnglishOnly(pdfFolder, worksheet.Filename);

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-emerald-50">
      {/* Header */}
      <div className="bg-white/70 border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <nav className="flex items-center text-sm text-gray-600 mb-4">
            <Link to="/" className="hover:text-emerald-600 transition-colors">{t('nav.home')}</Link>
            <span className="mx-2">→</span>
            <button 
              onClick={handleBackNavigation}
              className="hover:text-emerald-600 transition-colors cursor-pointer bg-transparent border-none p-0 text-sm text-gray-600 underline-offset-2 hover:underline"
            >
              {t('subject.title', { subject: subjectInTitle })}
            </button>
            <span className="mx-2">→</span>
            <span className="text-gray-900">{worksheetTitle(worksheet.Filename)}</span>
          </nav>
          
          {/* Back Button */}
          <div className="mb-6">
            <button 
              onClick={handleBackNavigation}
              className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              {t('detail.backTo', { subject: subjectInTitle })}
              {worksheet.returnGrade && (
                <span className="ml-2 text-xs bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full">
                  {['K', '1', '2'].includes(worksheet.returnGrade) ? t(`grade.${worksheet.returnGrade}`) : worksheet.returnGrade}
                </span>
              )}
              {worksheet.returnCategory && worksheet.returnCategory !== 'Activity' && (
                <span className="ml-2 text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                  {['Games', 'Parent Guide'].includes(worksheet.returnCategory) ? t(`subject.filter.${worksheet.returnCategory}`) : worksheet.returnCategory}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl shadow-xl p-8 lg:p-12 border border-gray-100"
        >
          {/* Badge Row */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
              category === 'Activity' ? 'bg-green-100 text-green-800' :
              category === 'Parent Guide' ? 'bg-blue-100 text-blue-800' :
              category === 'Games' || category === 'Ganes' ? 'bg-purple-100 text-purple-800' :
              'bg-gray-100 text-gray-800'
            }`}>
              {t(`category.${category === 'Games' || category === 'Ganes' ? 'Game' : category || 'Resource'}`)}
            </div>
            <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
              subject === 'Math' ? 'bg-orange-100 text-orange-800' :
              subject === 'Reading' ? 'bg-indigo-100 text-indigo-800' :
              'bg-emerald-100 text-emerald-800'
            }`}>
              {subjectLabel}
            </div>
            {worksheet['Grade Level'] && (
              <div className="flex flex-wrap gap-2">
                {worksheet['Grade Level'].replace(/['"]/g, '').split(',').map((grade, idx) => {
                  const cleanGrade = grade.trim();
                  const displayGrade = cleanGrade === 'K' ? 'K' : cleanGrade.match(/^\d+$/) ? t('detail.grade', { grade: cleanGrade }) : cleanGrade;
                  return (
                    <div key={idx} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-700">
                      {displayGrade}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Title */}
          <h1 className="text-4xl font-bold text-gray-900 mb-8 leading-tight">
            {worksheetTitle(worksheet.Filename)}
          </h1>

          {/* Video Section */}
          {worksheet['Video Title'] && worksheet['Video Title'] !== 'n/a' && worksheet['Video Title'].trim() !== '' && (
            <div className="mb-8">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">{t('detail.relatedVideo')}</h3>
              <p className="text-gray-700 mb-4 text-lg">{translateVideoTitle(videoTitle || worksheet['Video Title'])}</p>
              {t('detail.videoInEnglish') && (
                <p className="text-gray-500 -mt-2 mb-4 text-sm">{t('detail.videoInEnglish')}</p>
              )}
              {videoUrl ? (
                <YouTubeEmbed
                  videoId={getYouTubeVideoId(videoUrl)}
                  title={videoTitle}
                />
              ) : (
                <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <div className="text-gray-400 mb-2">
                    <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="text-gray-600">{t('detail.videoNotFound', { title: worksheet['Video Title'] })}</p>
                </div>
              )}
            </div>
          )}

          {/* Download Section */}
          <div className="border-t border-gray-200 pt-8">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {pdfExists === null ? t('detail.checking.title') :
                   pdfExists === false ? t('detail.missing.title') :
                   t('detail.ready.title')}
                </h3>
                <p className="text-gray-600">
                  {pdfExists === null ? t('detail.checking.body') :
                   pdfExists === false ? t('detail.missing.body') :
                   t('detail.ready.body')}
                </p>
                {pdfExists && englishOnly && (
                  <p className="mt-2 text-sm text-amber-700">{t('englishOnlyNote')}</p>
                )}
              </div>
              <div className="flex gap-3">
                {pdfExists === null ? (
                  <div className="inline-flex items-center px-6 py-3 bg-gray-300 text-gray-600 rounded-xl font-semibold">
                    <div className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-gray-600 mr-2"></div>
                    {t('detail.checkingButton')}
                  </div>
                ) : pdfExists === false ? (
                  <div className="inline-flex items-center px-6 py-3 bg-red-100 text-red-700 rounded-xl font-semibold">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.664-.833-2.464 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                    {t('detail.missingButton')}
                  </div>
                ) : (
                  <a
                    href={pdfUrl(pdfFolder, worksheet.Filename)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    {t('viewPdf')}
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default WorksheetDetail;
