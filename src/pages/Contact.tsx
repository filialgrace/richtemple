import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const Contact = () => {
    const { t, i18n } = useTranslation();
    const isZh = i18n.language.startsWith('zh') || (!i18n.language.startsWith('en'));

    return (
        <div className="min-h-screen pt-24 pb-16" style={{ background: 'linear-gradient(180deg, #fffbeb 0%, #ffffff 30%)' }}>
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    {/* Page Header */}
                    <div className="text-center mb-16">
                        <h1 className={`text-4xl md:text-5xl font-bold mb-4 ${isZh ? 'font-klee' : ''}`} style={{ color: '#92400e' }}>
                            {t('contact.title')}
                        </h1>
                        <div className="w-24 h-1 bg-amber-500 mx-auto mt-6 rounded-full" />
                    </div>

                    <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Information */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <div className="glass-card rounded-2xl p-8">
                                <h2 className="text-2xl font-bold mb-8 font-klee">
                                    {t('contact.findUs')}
                                </h2>

                                {/* Email */}
                                <div className="mb-8">
                                    <div className="flex items-start">
                                        <div className="flex-shrink-0">
                                            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                                                <svg className="w-6 h-6 text-amber-600" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                                </svg>
                                            </div>
                                        </div>
                                        <div className="ml-4">
                                            <h3 className="text-lg font-semibold text-gray-900 mb-1">
                                                {t('contact.email')}
                                            </h3>
                                            <a
                                                href="mailto:info@richtemple.net"
                                                className="text-amber-600 hover:text-amber-700 focus:outline-none focus:underline"
                                            >
                                                info@richtemple.net
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                {/* Location */}
                                <div className="mb-8">
                                    <div className="flex items-start">
                                        <div className="flex-shrink-0">
                                            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                                                <svg className="w-6 h-6 text-amber-600" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                    <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                                </svg>
                                            </div>
                                        </div>
                                        <div className="ml-4">
                                            <h3 className="text-lg font-semibold text-gray-900 mb-1">
                                                {t('contact.location')}
                                            </h3>
                                            <p className="text-gray-600">
                                                {t('contact.mapArea')}
                                            </p>
                                            <p className="text-gray-500 text-sm mt-1">
                                                {t('contact.address')}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Dao Center link */}
                                <div className="pt-8 border-t border-gray-200">
                                    <p className="text-gray-600 text-sm mb-4">
                                        {t('contact.welcomeMessage')}
                                    </p>
                                    <a
                                        href="https://upt1.org/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-block px-6 py-2 bg-amber-600 hover:bg-amber-500 text-white text-sm rounded-lg transition-colors"
                                    >
                                        {t('nav.daoCenter')} ↗
                                    </a>
                                </div>
                            </div>
                        </motion.div>

                        {/* Map */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                        >
                            <div className="glass-card rounded-2xl overflow-hidden h-full min-h-[500px] flex flex-col">
                                <div className="relative w-full flex-1">
                                    <iframe
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3313.0!2d-117.8625!3d33.8875!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDUzJzE1LjAiTiAxMTfCsDUxJzQ1LjAiVw!5e0!3m2!1sen!2sus!4v1"
                                        style={{ border: 0, width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        title="Enrichment Temple - 1000 Ortega Way, Placentia, CA 92870"
                                    />
                                </div>
                                <div className="p-4 text-center bg-white/80">
                                    <a
                                        href="https://www.google.com/maps/search/?api=1&query=1000+Ortega+Way+Placentia+CA+92870"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-block px-6 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-500 transition-colors text-sm"
                                    >
                                        {t('contact.openInGoogleMaps')}
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Contact;
