import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const Legal = () => {
    const { i18n } = useTranslation();
    const isZh = i18n.language.startsWith('zh') || (!i18n.language.startsWith('en'));

    return (
        <div className="min-h-screen pt-24 pb-16" style={{ background: 'linear-gradient(180deg, #fffbeb 0%, #ffffff 30%)' }}>
            <div className="container-custom max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className="text-4xl md:text-5xl font-klee font-bold mb-8" style={{ color: '#92400e' }}>
                        {isZh ? '法律資訊' : 'Legal Information'}
                    </h1>
                    <div className="w-24 h-1 bg-amber-500 mb-12 rounded-full" />

                    <div className="glass-card rounded-2xl p-8 md:p-12 space-y-8">
                        <section>
                            <h2 className="text-2xl font-bold mb-4">{isZh ? '版權聲明' : 'Copyright Notice'}</h2>
                            <p className="text-gray-700">
                                {isZh
                                    ? '© 2022 瑞祺佛堂。保留所有權利。本網站的所有內容，包括但不限於文字、圖形、圖像、音訊和視訊，均受版權法保護。未經明確書面許可，不得複製、分發或傳輸本網站的任何內容。'
                                    : '© 2022 Enrichment Temple. All rights reserved. All content on this website, including but not limited to text, graphics, images, audio, and video, is protected by copyright law. No part of this website may be reproduced, distributed, or transmitted without explicit written permission.'}
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-4">{isZh ? '使用條款' : 'Terms of Use'}</h2>
                            <p className="text-gray-700 mb-4">
                                {isZh
                                    ? '使用本網站即表示您同意遵守以下條款和條件：'
                                    : 'By using this website, you agree to comply with the following terms and conditions:'}
                            </p>
                            <ul className="list-disc pl-6 text-gray-700 space-y-2">
                                <li>{isZh ? '您將合法且負責任地使用本網站' : 'You will use this website lawfully and responsibly'}</li>
                                <li>{isZh ? '您不會嘗試未經授權存取本網站的任何部分' : 'You will not attempt unauthorized access to any part of the website'}</li>
                                <li>{isZh ? '您不會使用本網站從事任何非法活動' : 'You will not use the website for any illegal activities'}</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-4">{isZh ? '免責聲明' : 'Disclaimer'}</h2>
                            <p className="text-gray-700">
                                {isZh
                                    ? '本網站提供的資訊僅供一般參考之用。雖然我們努力保持資訊的最新和準確，但我們不對資訊的完整性、準確性或可靠性作出任何聲明或保證。'
                                    : 'The information provided on this website is for general informational purposes only. While we strive to keep the information up-to-date and accurate, we make no representations or warranties of any kind about the completeness, accuracy, or reliability of the information.'}
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-4">{isZh ? '聯絡資訊' : 'Contact Information'}</h2>
                            <p className="text-gray-700">
                                {isZh
                                    ? '如果您對本法律聲明有任何疑問，請聯絡：'
                                    : 'If you have any questions about this legal notice, please contact:'}
                            </p>
                            <p className="text-amber-600 mt-2">
                                <a href="mailto:info@richtemple.net" className="hover:underline">
                                    info@richtemple.net
                                </a>
                            </p>
                        </section>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Legal;
