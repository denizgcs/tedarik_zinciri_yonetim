
import React from 'react';
import { NavLink } from 'react-router-dom';
import { BarChart2, FolderKanban, Truck, Users, ArrowRight, Package, Shield, Zap, TrendingUp, CheckCircle, Star, Building2, Globe, Award } from 'lucide-react';

const FeatureCard: React.FC<{icon: React.ReactNode, title: string, description: string}> = ({ icon, title, description }) => (
    <div className="group bg-white dark:bg-slate-800/50 p-8 rounded-xl shadow-lg hover:shadow-2xl border border-slate-200/50 dark:border-slate-700/50 hover:border-primary-200 dark:hover:border-primary-800 transform hover:-translate-y-1 transition-all duration-500">
        <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 dark:from-primary-600 dark:to-primary-700 rounded-xl mb-6 text-white group-hover:scale-110 transition-transform duration-300">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3">{title}</h3>
        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{description}</p>
    </div>
);

const StatCard: React.FC<{number: string, label: string}> = ({ number, label }) => (
    <div className="text-center">
        <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">{number}</div>
        <div className="text-slate-600 dark:text-slate-400 font-medium">{label}</div>
    </div>
);

const TestimonialCard: React.FC<{name: string, company: string, testimonial: string}> = ({ name, company, testimonial }) => (
    <div className="bg-white dark:bg-slate-800/50 p-8 rounded-xl shadow-lg border border-slate-200/50 dark:border-slate-700/50">
        <div className="flex mb-4">
            {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
            ))}
        </div>
        <p className="text-slate-600 dark:text-slate-400 mb-6 italic">"{testimonial}"</p>
        <div>
            <div className="font-semibold text-slate-800 dark:text-white">{name}</div>
            <div className="text-sm text-slate-500 dark:text-slate-400">{company}</div>
        </div>
    </div>
);

const LandingPage: React.FC = () => {
    return (
        <div className="bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 animate-fade-in">
            {/* Header */}
            <header className="sticky top-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl shadow-lg border-b border-slate-200/20 dark:border-slate-700/20 z-50">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-5">
                        <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2 text-2xl font-bold text-primary-600">
                                <div className="p-2 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg">
                                    <Package className="w-6 h-6 text-white"/>
                                </div>
                                <span className="bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">ZincirYönet</span>
                            </div>
                        </div>
                        <nav className="hidden md:flex items-center space-x-8">
                            <button 
                                onClick={() => document.getElementById('ozellikler')?.scrollIntoView({ behavior: 'smooth' })}
                                className="text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors"
                            >
                                Özellikler
                            </button>
                            <button 
                                onClick={() => document.getElementById('cozumler')?.scrollIntoView({ behavior: 'smooth' })}
                                className="text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors"
                            >
                                Çözümler
                            </button>
                            <button 
                                onClick={() => document.getElementById('referanslar')?.scrollIntoView({ behavior: 'smooth' })}
                                className="text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors"
                            >
                                Referanslar
                            </button>
                        </nav>
                        <div className="flex items-center gap-4">
                            <NavLink 
                                to="/login" 
                                className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-600 to-primary-700 text-white px-6 py-3 rounded-xl font-semibold hover:from-primary-700 hover:to-primary-800 transform hover:scale-105 transition-all duration-200 shadow-lg"
                            >
                                <span>Giriş Yap</span>
                                <ArrowRight className="w-4 h-4" />
                            </NavLink>
                        </div>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative py-24 sm:py-32 lg:py-40 overflow-hidden">
                {/* Background Elements */}
                <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-primary-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(148_163_184/0.15)_1px,transparent_0)] [background-size:32px_32px] dark:bg-[radial-gradient(circle_at_1px_1px,rgb(148_163_184/0.05)_1px,transparent_0)]"></div>
                
                <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-5xl mx-auto">
                        {/* Trust Badge */}
                        <div className="inline-flex items-center gap-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm px-4 py-2 rounded-full border border-slate-200/50 dark:border-slate-700/50 text-sm font-medium text-slate-600 dark:text-slate-300 mb-8">
                            <Shield className="w-4 h-4 text-primary-600" />
                            <span>Kurumsal Güvenlik & ISO 27001 Uyumlu</span>
                        </div>

                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight">
                            Tedarik Zincirinizi
                            <br/>
                            <span className="bg-gradient-to-r from-primary-600 via-primary-500 to-primary-700 bg-clip-text text-transparent">
                                Dijital Dönüşüme
                            </span>
                            <br/>
                            Hazırlayın
                        </h1>
                        
                        <p className="mt-8 max-w-3xl mx-auto text-xl text-slate-600 dark:text-slate-300 leading-relaxed">
                            Projelerinizi, tedarikçilerinizi ve envanterinizi tek platformdan yönetin. 
                            <strong className="text-slate-800 dark:text-white"> Yapay zeka destekli</strong> analitik ve raporlama ile 
                            operasyonel verimliliğinizi %40'a kadar artırın.
                        </p>

                        <div className="mt-12 flex justify-center">
                            <NavLink 
                                to="/login" 
                                className="group inline-flex items-center gap-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-primary-700 hover:to-primary-800 transform hover:scale-105 transition-all duration-300 shadow-xl shadow-primary-500/25"
                            >
                                <Zap className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                                <span>Platformu Keşfet</span>
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </NavLink>
                        </div>

                        {/* Stats */}
                        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-slate-200/50 dark:border-slate-700/50 pt-12">
                            <StatCard number="500+" label="Aktif Şirket" />
                            <StatCard number="50K+" label="İşlem Hacmi" />
                            <StatCard number="99.9%" label="Uptime Garantisi" />
                            <StatCard number="24/7" label="Teknik Destek" />
                        </div>
                    </div>
                </div>
            </section>
            
            {/* Features Section */}
            <section id="ozellikler" className="py-24 sm:py-32 bg-slate-50 dark:bg-slate-800/30">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <div className="inline-flex items-center gap-2 bg-primary-100 dark:bg-primary-900/30 px-4 py-2 rounded-full text-primary-700 dark:text-primary-300 font-medium mb-6">
                            <Award className="w-4 h-4" />
                            <span>Endüstri Lideri Özellikler</span>
                        </div>
                        <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-6">
                            Tedarik Zincirinizde
                            <br />
                            <span className="text-primary-600 dark:text-primary-400">Devrim Yaratın</span>
                        </h2>
                        <p className="max-w-3xl mx-auto text-xl text-slate-600 dark:text-slate-300">
                            İleri teknoloji ve kullanıcı deneyimini bir araya getiren özelliklerle 
                            işletmenizi geleceğe taşıyın.
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
                        <FeatureCard 
                            icon={<FolderKanban className="w-8 h-8" />}
                            title="Proje Bazlı Yönetim"
                            description="Tüm tedarik süreçlerinizi projelere ayırın. Her proje için özel tedarikçi ve ürün atamaları yapın, bütçenizi ve envanterinizi proje bazında takip edin. Real-time dashboard ile proje ilerlemesini anlık izleyin."
                        />
                        <FeatureCard 
                            icon={<Users className="w-8 h-8" />}
                            title="Merkezi Tedarikçi Ağı"
                            description="Şirketinize özel tedarikçileri sisteme ekleyin, performanslarını izleyin ve tüm satın alma uzmanlarınızın onaylı tedarikçilerden sipariş vermesini sağlayın. Tedarikçi skorlama sistemi ile en iyi partnerleri belirleyin."
                        />
                        <FeatureCard 
                            icon={<BarChart2 className="w-8 h-8" />}
                            title="AI Destekli Analitik"
                            description="Google Gemini'nin gücüyle verilerinizi konuşturun. Harcama trendleri, proje maliyetleri ve tedarikçi performansı hakkında anlık, görsel raporlar alın. Predictive analytics ile gelecek ihtiyaçlarınızı öngörün."
                        />
                        <FeatureCard 
                            icon={<Truck className="w-8 h-8" />}
                            title="Akıllı Stok Yönetimi"
                            description="Proje envanterinizi anlık olarak izleyin, kritik stok seviyeleri için otomatik alarmlar kurun ve siparişlerinizin durumunu uçtan uca takip edin. IoT entegrasyonu ile stok hareketlerini otomatik güncelleyin."
                        />
                    </div>

                    {/* Additional Features */}
                    <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-8 border border-slate-200/50 dark:border-slate-700/50">
                        <div className="text-center mb-12">
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                                Ve Daha Fazlası...
                            </h3>
                            <p className="text-slate-600 dark:text-slate-400">
                                Kurumsal ihtiyaçlarınızı karşılayan gelişmiş özellikler
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="flex items-center gap-3">
                                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                <span className="text-slate-700 dark:text-slate-300">Otomatik Faturalama & Muhasebe</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                <span className="text-slate-700 dark:text-slate-300">Mobil Uygulama Desteği</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                <span className="text-slate-700 dark:text-slate-300">API Entegrasyonları</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                <span className="text-slate-700 dark:text-slate-300">Çok Dilli Destek</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                <span className="text-slate-700 dark:text-slate-300">GDPR Uyumlu Veri Koruması</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                <span className="text-slate-700 dark:text-slate-300">7/24 Teknik Destek</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Solutions Section */}
            <section id="cozumler" className="py-24 sm:py-32">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <div className="inline-flex items-center gap-2 bg-primary-100 dark:bg-primary-900/30 px-4 py-2 rounded-full text-primary-700 dark:text-primary-300 font-medium mb-6">
                            <Globe className="w-4 h-4" />
                            <span>Sektör Çözümleri</span>
                        </div>
                        <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-6">
                            Her Rol İçin Özel
                            <br />
                            <span className="text-primary-600 dark:text-primary-400">Çözümler</span>
                        </h2>
                        <p className="max-w-3xl mx-auto text-xl text-slate-600 dark:text-slate-300">
                            Farklı departmanların ihtiyaçlarına özel olarak tasarlanmış 
                            kullanıcı deneyimi ve işlevler.
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Manager */}
                        <div className="group bg-white dark:bg-slate-800/50 p-8 rounded-2xl border border-slate-200/50 dark:border-slate-700/50 hover:border-primary-200 dark:hover:border-primary-800 transition-all duration-300">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                                    <TrendingUp className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Yöneticiler</h3>
                            </div>
                            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                                Stratejik kararlar alın, performansı izleyin ve kaynakları optimize edin.
                            </p>
                            <ul className="space-y-3">
                                <li className="flex items-center gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                    <span className="text-slate-700 dark:text-slate-300">Executive Dashboard</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                    <span className="text-slate-700 dark:text-slate-300">Bütçe & Maliyet Analizi</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                    <span className="text-slate-700 dark:text-slate-300">Performans Raporları</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                    <span className="text-slate-700 dark:text-slate-300">Tedarikçi Yönetimi</span>
                                </li>
                            </ul>
                        </div>

                        {/* Specialist */}
                        <div className="group bg-white dark:bg-slate-800/50 p-8 rounded-2xl border border-slate-200/50 dark:border-slate-700/50 hover:border-primary-200 dark:hover:border-primary-800 transition-all duration-300">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                                    <Users className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Satın Alma Uzmanları</h3>
                            </div>
                            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                                Operasyonel süreçleri yönetin ve günlük iş akışlarınızı optimize edin.
                            </p>
                            <ul className="space-y-3">
                                <li className="flex items-center gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                    <span className="text-slate-700 dark:text-slate-300">Proje Bazlı Sipariş</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                    <span className="text-slate-700 dark:text-slate-300">Envanter Takibi</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                    <span className="text-slate-700 dark:text-slate-300">Otomatik Alarmlar</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                    <span className="text-slate-700 dark:text-slate-300">Mobil Erişim</span>
                                </li>
                            </ul>
                        </div>

                        {/* Supplier */}
                        <div className="group bg-white dark:bg-slate-800/50 p-8 rounded-2xl border border-slate-200/50 dark:border-slate-700/50 hover:border-primary-200 dark:hover:border-primary-800 transition-all duration-300">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                                    <Truck className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Tedarikçiler</h3>
                            </div>
                            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                                Müşteri ilişkilerinizi güçlendirin ve satış süreçlerinizi dijitalleştirin.
                            </p>
                            <ul className="space-y-3">
                                <li className="flex items-center gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                    <span className="text-slate-700 dark:text-slate-300">Ürün Katalog Yönetimi</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                    <span className="text-slate-700 dark:text-slate-300">Sipariş Durumu Takibi</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                    <span className="text-slate-700 dark:text-slate-300">Fatura & Ödeme Yönetimi</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                    <span className="text-slate-700 dark:text-slate-300">Performans Analitikleri</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section id="referanslar" className="py-24 sm:py-32 bg-slate-50 dark:bg-slate-800/30">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <div className="inline-flex items-center gap-2 bg-primary-100 dark:bg-primary-900/30 px-4 py-2 rounded-full text-primary-700 dark:text-primary-300 font-medium mb-6">
                            <Star className="w-4 h-4" />
                            <span>Müşteri Deneyimleri</span>
                        </div>
                        <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-6">
                            Güvenilir Referanslar
                        </h2>
                        <p className="max-w-3xl mx-auto text-xl text-slate-600 dark:text-slate-300">
                            500+ şirketin tercihi ZincirYönet. Müşterilerimizin deneyimlerini keşfedin.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <TestimonialCard 
                            name="Mehmet Öztürk"
                            company="Teknoloji A.Ş. - Satın Alma Müdürü"
                            testimonial="ZincirYönet sayesinde tedarik süreçlerimizi %40 hızlandırdık. AI destekli raporlama özelliği karar verme süreçlerimizi devrim niteliğinde değiştirdi."
                        />
                        <TestimonialCard 
                            name="Ayşe Demir"
                            company="İnşaat Ltd. - Operasyon Müdürü"
                            testimonial="Proje bazlı envanter takibi özelliği sayesinde malzeme kayıplarımızı minimize ettik. Artık her projenin karlılığını gerçek zamanlı olarak izleyebiliyoruz."
                        />
                        <TestimonialCard 
                            name="Can Yılmaz"
                            company="Endüstri A.Ş. - Genel Müdür"
                            testimonial="Tedarikçi ağımızı merkezi bir platformda yönetmek operasyonel verimliliğimizi büyük ölçüde artırdı. Müthiş bir çözüm!"
                        />
                    </div>

                    {/* Trust Badges */}
                    <div className="mt-20 text-center">
                        <p className="text-slate-500 dark:text-slate-400 mb-8">Güvenilir teknoloji partnerleri</p>
                        <div className="flex items-center justify-center gap-12 opacity-60 dark:opacity-40">
                            <div className="text-2xl font-bold text-slate-600 dark:text-slate-400">Google Cloud</div>
                            <div className="text-2xl font-bold text-slate-600 dark:text-slate-400">Microsoft Azure</div>
                            <div className="text-2xl font-bold text-slate-600 dark:text-slate-400">AWS</div>
                            <div className="text-2xl font-bold text-slate-600 dark:text-slate-400">ISO 27001</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-gradient-to-r from-primary-600 to-primary-700 text-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl sm:text-5xl font-bold mb-6">
                        Dijital Dönüşümünüzü
                        <br />
                        Bugün Başlatın
                    </h2>
                    <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
                        Platformumuzu keşfederek tedarik zinciri yönetiminizi nasıl 
                        geleceğe taşıyabileceğinizi öğrenin.
                    </p>
                    <div className="flex justify-center">
                        <NavLink 
                            to="/login" 
                            className="inline-flex items-center gap-3 bg-white text-primary-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-primary-50 transform hover:scale-105 transition-all duration-300 shadow-xl"
                        >
                            <Zap className="w-6 h-6" />
                            <span>Giriş Yap ve Keşfet</span>
                        </NavLink>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-900 dark:bg-slate-950 text-slate-400">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {/* Brand */}
                        <div className="col-span-1 md:col-span-2">
                            <div className="flex items-center gap-2 text-2xl font-bold text-white mb-4">
                                <div className="p-2 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg">
                                    <Package className="w-6 h-6 text-white"/>
                                </div>
                                <span>ZincirYönet</span>
                            </div>
                            <p className="text-slate-400 mb-6 max-w-md">
                                Tedarik zinciri yönetiminde yapay zeka destekli çözümler sunan 
                                Türkiye'nin önde gelen teknoloji platformu.
                            </p>
                            <div className="flex items-center gap-4">
                                <span className="text-sm">Bizi takip edin:</span>
                                <div className="flex gap-3">
                                    <a href="#" className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors">
                                        <span className="text-xs">Li</span>
                                    </a>
                                    <a href="#" className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors">
                                        <span className="text-xs">Tw</span>
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="text-white font-semibold mb-4">Çözümler</h4>
                            <ul className="space-y-2">
                                <li><a href="#" className="hover:text-primary-400 transition-colors">Proje Yönetimi</a></li>
                                <li><a href="#" className="hover:text-primary-400 transition-colors">Tedarikçi Ağı</a></li>
                                <li><a href="#" className="hover:text-primary-400 transition-colors">AI Analitik</a></li>
                                <li><a href="#" className="hover:text-primary-400 transition-colors">Stok Yönetimi</a></li>
                            </ul>
                        </div>

                        {/* Support */}
                        <div>
                            <h4 className="text-white font-semibold mb-4">Destek</h4>
                            <ul className="space-y-2">
                                <li><a href="#" className="hover:text-primary-400 transition-colors">Yardım Merkezi</a></li>
                                <li><a href="#" className="hover:text-primary-400 transition-colors">API Dokümantasyonu</a></li>
                                <li><a href="#" className="hover:text-primary-400 transition-colors">Eğitim Videoları</a></li>
                                <li><a href="#" className="hover:text-primary-400 transition-colors">İletişim</a></li>
                            </ul>
                        </div>
                    </div>

                    <hr className="border-slate-800 my-8" />
                    
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <p className="text-sm">&copy; {new Date().getFullYear()} ZincirYönet. Tüm hakları saklıdır.</p>
                        <div className="flex gap-6 text-sm mt-4 md:mt-0">
                            <a href="#" className="hover:text-primary-400 transition-colors">Gizlilik Politikası</a>
                            <a href="#" className="hover:text-primary-400 transition-colors">Kullanım Şartları</a>
                            <a href="#" className="hover:text-primary-400 transition-colors">KVKK</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
