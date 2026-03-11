import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Home = () => {
    const { t } = useTranslation();

    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: false },
        transition: { duration: 0.8 },
    };

    // Staggered letter animation for divine text
    const letterVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: (i: number) => ({
            opacity: 1,
            y: 0,
            transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' as const },
        }),
    };

    const divineCenter = ['明', '明', '上', '帝', '', '無', '量', '清', '虛', '', '萬', '靈', '真', '宰'];
    const divineLeft = ['三', '界', '十', '方'];
    const divineRight = ['至', '尊', '至', '聖'];

    // Particles config
    const particles = Array.from({ length: 12 }, (_, i) => ({
        id: i,
        size: Math.random() * 4 + 2,
        left: `${Math.random() * 100}%`,
        delay: Math.random() * 8,
        duration: Math.random() * 6 + 8,
        opacity: Math.random() * 0.3 + 0.1,
    }));

    return (
        <div className="relative leading-none">
            {/* Section 1: Hero with temple front photo */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
                {/* Photo background */}
                <div
                    className="absolute inset-0 bg-hero parallax"
                    role="img"
                    aria-label="Enrichment Temple interior"
                >
                    {/* Warm overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-amber-900/30 via-amber-800/20 to-white/80" />
                    <div className="absolute inset-0 bg-yellow-50/30" />
                </div>

                {/* Floating particles */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
                    {particles.map((p) => (
                        <div
                            key={p.id}
                            className="particle"
                            style={{
                                width: p.size,
                                height: p.size,
                                left: p.left,
                                bottom: '-10px',
                                background: `rgba(217, 119, 6, ${p.opacity})`,
                                animationDelay: `${p.delay}s`,
                                animationDuration: `${p.duration}s`,
                            }}
                        />
                    ))}
                </div>

                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                    >
                        <h1 className="text-6xl md:text-8xl font-klee mb-4 text-shadow" style={{ color: '#ffffff' }}>
                            {t('home.chineseTitle')}
                        </h1>
                        <p className="text-xl md:text-2xl font-inter text-white/80 mb-8 tracking-wide text-shadow">
                            {t('nav.subtitle')}
                        </p>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="text-lg md:text-xl text-white/70 mb-12 max-w-2xl mx-auto leading-relaxed text-shadow"
                    >
                        {t('home.welcomeSub')}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                    >
                        <Link
                            to="/about"
                            className="px-8 py-3 bg-amber-600 hover:bg-amber-500 text-white rounded-full font-medium transition-all duration-300 shadow-lg shadow-amber-600/30 hover:shadow-amber-500/40 hover:-translate-y-0.5 glow"
                        >
                            {t('nav.about')}
                        </Link>
                        <a
                            href="https://upt1.org/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-8 py-3 bg-white/20 backdrop-blur-md border border-white/30 hover:bg-white/30 text-white rounded-full font-medium transition-all duration-300 shadow-lg hover:-translate-y-0.5"
                        >
                            {t('home.visitDaoCenter')}
                        </a>
                    </motion.div>
                </div>

                {/* Scroll indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.5 }}
                    className="absolute bottom-8 right-8"
                >
                    <div className="w-6 h-10 border-2 border-white/60 rounded-full flex items-start justify-center p-2">
                        <motion.div
                            animate={{ y: [0, 12, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="w-1 h-2 bg-white/60 rounded-full"
                        />
                    </div>
                </motion.div>
            </section>

            {/* Section 2: Divine Text with temple right photo */}
            <section
                className="relative min-h-screen flex items-center justify-center overflow-hidden"
                aria-label={t('home.divineText')}
            >
                {/* Photo background with parallax */}
                <div
                    className="absolute inset-0 bg-divine parallax"
                    role="img"
                    aria-label="Temple altar close-up"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-900/60 via-amber-800/50 to-yellow-900/60" />
                </div>

                <div className="relative z-10 text-white px-4 w-full h-full flex items-center justify-center">
                    <motion.div
                        className="flex items-center justify-center gap-8 md:gap-16"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: false, amount: 0.3 }}
                    >
                        {/* Left Column: 三界十方 */}
                        <div className="flex flex-col items-center gap-2 text-3xl md:text-5xl font-klee self-center text-shadow-lg" aria-hidden="true">
                            {divineLeft.map((char, i) => (
                                <motion.span key={`left-${i}`} custom={i + 2} variants={letterVariants}>
                                    {char}
                                </motion.span>
                            ))}
                        </div>

                        {/* Center Column */}
                        <h2 className="sr-only">{t('home.divineText')}</h2>
                        <div className="flex flex-col items-center gap-2 text-4xl md:text-6xl font-klee text-shadow-lg" aria-hidden="true">
                            {divineCenter.map((char, i) =>
                                char === '' ? (
                                    <span key={`center-${i}`} className="my-2" />
                                ) : (
                                    <motion.span key={`center-${i}`} custom={i} variants={letterVariants}>
                                        {char}
                                    </motion.span>
                                )
                            )}
                        </div>

                        {/* Right Column: 至尊至聖 */}
                        <div className="flex flex-col items-center gap-2 text-3xl md:text-5xl font-klee self-center text-shadow-lg" aria-hidden="true">
                            {divineRight.map((char, i) => (
                                <motion.span key={`right-${i}`} custom={i + 2} variants={letterVariants}>
                                    {char}
                                </motion.span>
                            ))}
                        </div>
                    </motion.div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-slate-900/70 z-20" />
            </section>

            {/* Section 3: Wisdom Text */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-20">
                <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-slate-900/70 to-transparent z-20" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #1e293b 0%, #0f172a 50%, #1e293b 100%)' }}>
                    <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-gray-800/70 to-zinc-900/80" />
                    {/* Subtle bokeh effect */}
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />
                    <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-amber-400/5 rounded-full blur-3xl" />
                </div>

                <div className="relative z-10 text-center text-white px-4 max-w-5xl">
                    <motion.div {...fadeInUp} className="mb-12">
                        <h2 className="text-3xl md:text-5xl font-klee mb-6 leading-relaxed text-shadow">
                            {t('home.wisdomText')}
                        </h2>
                        <div className="w-24 h-1 bg-amber-500 mx-auto rounded-full glow" />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: false }}
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                    >
                        <Link
                            to="/about"
                            className="px-8 py-3 bg-amber-600 hover:bg-amber-500 text-white rounded-full font-medium transition-colors duration-300 shadow-lg shadow-amber-900/20"
                        >
                            {t('nav.about')}
                        </Link>
                        <a
                            href="https://upt1.org/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-8 py-3 bg-transparent border border-white/30 hover:bg-white/10 text-white rounded-full font-medium transition-colors duration-300 backdrop-blur-sm"
                        >
                            {t('home.visitDaoCenter')}
                        </a>
                    </motion.div>
                </div>
            </section>

            {/* Section 4: Calendar + Cards with Gradient Mesh */}
            <section className="py-24 px-4 gradient-mesh">
                <div className="container-custom max-w-5xl">
                    {/* Calendar Section */}
                    <motion.div {...fadeInUp} className="mb-12">
                        <div className="text-center mb-8">
                            <h2 className="text-3xl md:text-4xl font-klee mb-2" style={{ color: '#92400e' }}>
                                {t('home.calendarTitle')}
                            </h2>
                            <p className="text-gray-500">{t('home.calendarSubtitle')}</p>
                        </div>

                        <div className="glass-card rounded-2xl overflow-hidden mb-6 glow">
                            <iframe
                                src="https://calendar.google.com/calendar/embed?src=7800neiemkjcda4fo6r1kit450%40group.calendar.google.com&ctz=America%2FLos_Angeles&showTitle=0&showNav=1&showDate=1&showPrint=0&showTabs=0&showCalendars=0&showTz=0"
                                style={{ border: 0, width: '100%', height: '500px' }}
                                title="Enrichment Temple Calendar"
                            />
                        </div>

                        <div className="text-center">
                            <a
                                href="https://calendar.google.com/calendar/u/0?cid=NzgwMG5laWVta2pjZGE0Zm82cjFraXQ0NTBAZ3JvdXAuY2FsZW5kYXIuZ29vZ2xlLmNvbQ"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-amber-600 hover:bg-amber-500 text-white rounded-full font-medium transition-all duration-300 shadow-lg shadow-amber-600/20 hover:-translate-y-0.5"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                </svg>
                                {t('home.subscribeGoogle')}
                            </a>
                        </div>
                    </motion.div>

                    {/* Quick Link Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
                        {/* About Card with temple image */}
                        <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0 }}>
                            <Link to="/about" className="block glass-card rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full group">
                                <div className="h-48 overflow-hidden">
                                    <img
                                        src="/static/hero_front.jpg"
                                        alt="Enrichment Temple interior"
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                </div>
                                <div className="p-8">
                                    <h3 className="text-xl font-bold text-gray-900 mb-2 font-klee">{t('nav.about')}</h3>
                                    <p className="text-gray-500 text-sm">{t('about.callToAction')}</p>
                                </div>
                            </Link>
                        </motion.div>

                        {/* Dao Center Card */}
                        <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.1 }}>
                            <a
                                href="https://upt1.org/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block glass-card rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full group"
                            >
                                <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                                    <svg className="w-7 h-7 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2 font-klee">{t('home.daoCenterTitle')}</h3>
                                <p className="text-gray-500 text-sm">{t('home.daoCenterDesc')}</p>
                            </a>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
