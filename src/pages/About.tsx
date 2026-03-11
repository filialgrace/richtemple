import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const religions = [
    { name: '佛教', nameEn: 'Buddhism', figure: '釋迦牟尼佛', figureEn: 'Buddha Shakyamuni' },
    { name: '基督教', nameEn: 'Christianity', figure: '耶穌基督', figureEn: 'Jesus Christ' },
    { name: '回教', nameEn: 'Islam', figure: '穆罕默德', figureEn: 'Prophet Muhammad' },
    { name: '道教', nameEn: 'Taoism', figure: '老子', figureEn: 'Laozi' },
    { name: '儒教', nameEn: 'Confucianism', figure: '孔子', figureEn: 'Confucius' },
];

const About = () => {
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
                        <h1 className="text-4xl md:text-5xl font-klee mb-4" style={{ color: '#92400e' }}>
                            {t('about.title')}
                        </h1>
                        <div className="w-24 h-1 bg-amber-500 mx-auto mt-6 rounded-full" />
                    </div>

                    {/* Temple Image Hero */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        className="max-w-5xl mx-auto mb-16"
                    >
                        <div className="tilt-card">
                            <div className="tilt-card-inner rounded-2xl overflow-hidden shadow-2xl">
                                <img
                                    src="/static/hero_right.jpg"
                                    alt="Enrichment Temple altar"
                                    className="w-full h-64 md:h-96 object-cover"
                                />
                            </div>
                        </div>
                    </motion.div>

                    {/* Temple Description */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="max-w-4xl mx-auto mb-16"
                    >
                        <div className="glass-card rounded-2xl p-8 md:p-12">
                            <h2 className="text-3xl font-klee font-bold mb-6 text-center" style={{ color: '#92400e' }}>
                                {t('nav.title')}
                            </h2>
                            <p className="text-lg text-gray-700 leading-relaxed font-klee">
                                {t('about.templeDescription')}
                            </p>
                        </div>
                    </motion.div>

                    {/* Purpose of Tao Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="max-w-4xl mx-auto mb-16"
                    >
                        <div className="glass-card rounded-2xl p-8 md:p-12" style={{ background: 'rgba(255, 251, 235, 0.85)', backdropFilter: 'blur(12px)' }}>
                            <h2 className="text-3xl font-klee font-bold mb-6 text-center" style={{ color: '#92400e' }}>
                                {t('about.purposeTitle')}
                            </h2>
                            <div className={`text-lg text-gray-700 leading-relaxed font-klee ${isZh ? 'text-center' : 'text-left'} space-y-3`}>
                                {t('about.purposeItems', { returnObjects: true }) &&
                                    (t('about.purposeItems', { returnObjects: true }) as string[]).map((item: string, index: number) => (
                                        <p key={index} className="leading-relaxed">
                                            {item}
                                        </p>
                                    ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Five Great Religions */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="mb-16"
                    >
                        <h2 className="text-3xl font-klee font-bold mb-8 text-center" style={{ color: '#92400e' }}>
                            {t('about.fiveReligionsTitle')}
                        </h2>

                        {/* Five Saints Painting */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.7 }}
                            className="max-w-4xl mx-auto mb-12"
                        >
                            <div
                                className="relative rounded-2xl overflow-hidden"
                                style={{
                                    boxShadow: '0 0 40px rgba(180, 130, 50, 0.25), 0 8px 32px rgba(0,0,0,0.15)',
                                }}
                            >
                                {/* Decorative outer frame */}
                                <div
                                    className="p-1 rounded-2xl"
                                    style={{
                                        background: 'linear-gradient(135deg, #d4a853 0%, #f5e6c8 25%, #d4a853 50%, #f5e6c8 75%, #d4a853 100%)',
                                    }}
                                >
                                    {/* Inner frame */}
                                    <div
                                        className="p-1 rounded-xl"
                                        style={{ background: 'rgba(60, 40, 20, 0.6)' }}
                                    >
                                        <div className="relative rounded-lg overflow-hidden">
                                            <img
                                                src="/static/five-saints.jpg"
                                                alt={isZh ? '五教聖人' : 'The Five Saints'}
                                                className="w-full h-auto object-cover"
                                                style={{ display: 'block' }}
                                            />
                                            {/* Subtle gradient overlay at bottom for caption */}
                                            <div
                                                className="absolute bottom-0 left-0 right-0 py-3 px-4 text-center"
                                                style={{
                                                    background: 'linear-gradient(transparent, rgba(0,0,0,0.55))',
                                                }}
                                            >
                                                <p className="text-white/90 font-klee text-sm md:text-base tracking-wide">
                                                    {isZh ? '五教聖人 — 釋迦牟尼佛・穆罕默德・耶穌基督・老子・孔子' : 'The Five Saints — Buddha · Muhammad · Jesus · Laozi · Confucius'}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
                            {religions.map((religion, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.5, delay: 0.1 * index }}
                                    whileHover={{ scale: 1.05 }}
                                    className="glass-card rounded-xl p-6 text-center border-t-4 border-amber-500"
                                >
                                    <h3 className="text-2xl font-klee font-bold mb-2">
                                        {religion.name}
                                    </h3>
                                    <p className="text-gray-600 mb-4 font-inter">{religion.nameEn}</p>
                                    <div className="pt-4 border-t border-gray-200">
                                        <p className="text-lg font-klee font-medium">
                                            {religion.figure}
                                        </p>
                                        <p className="text-sm text-gray-600 font-inter">{religion.figureEn}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Call to Action */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 1 }}
                        className="mt-16 text-center"
                    >
                        <p className="text-lg text-gray-700 mb-6 font-klee">
                            {t('about.callToAction')}
                        </p>
                        <a
                            href="https://upt1.org/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block px-8 py-3 bg-amber-600 hover:bg-amber-500 text-white rounded-full font-medium transition-all duration-300 shadow-lg shadow-amber-600/20 hover:-translate-y-0.5"
                        >
                            {t('nav.daoCenter')} ↗
                        </a>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
};

export default About;
