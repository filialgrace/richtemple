import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const Footer = () => {
    const { t } = useTranslation();
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 text-gray-300 py-12">
            <div className="container-custom">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Temple Info */}
                    <div>
                        <h3 className="text-xl font-bold text-white mb-4 font-klee">
                            {t('nav.title')}
                        </h3>
                        <p className="text-sm text-gray-400">
                            {t('home.welcomeSub')}
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4">
                            {t('nav.links')}
                        </h3>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/" className="text-sm hover:text-amber-400 transition-colors focus:outline-none focus:underline">
                                    {t('nav.home')}
                                </Link>
                            </li>
                            <li>
                                <Link to="/about" className="text-sm hover:text-amber-400 transition-colors focus:outline-none focus:underline">
                                    {t('nav.about')}
                                </Link>
                            </li>
                            <li>
                                <Link to="/contact" className="text-sm hover:text-amber-400 transition-colors focus:outline-none focus:underline">
                                    {t('nav.contact')}
                                </Link>
                            </li>
                            <li>
                                <a href="https://upt1.org/" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-amber-400 transition-colors focus:outline-none focus:underline">
                                    {t('footer.daoCenterLink')} ↗
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Dao Center */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4">
                            {t('home.daoCenterTitle')}
                        </h3>
                        <p className="text-sm mb-4">{t('home.daoCenterDesc')}</p>
                        <a
                            href="https://upt1.org/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white text-sm rounded-lg transition-colors"
                        >
                            {t('home.visitDaoCenter')}
                        </a>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 pt-8 border-t border-gray-800">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                        <p className="text-sm text-gray-400">
                            Copyright 2022–{currentYear} – {t('nav.title')}
                        </p>
                        <div className="flex space-x-6">
                            <Link to="/privacy" className="text-sm text-gray-400 hover:text-amber-400 transition-colors focus:outline-none focus:underline">
                                {t('footer.privacyPolicy')}
                            </Link>
                            <Link to="/legal" className="text-sm text-gray-400 hover:text-amber-400 transition-colors focus:outline-none focus:underline">
                                {t('footer.legalInfo')}
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
