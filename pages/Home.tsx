import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { SERVICES, STATS, PROJECTS } from '../constants';
import ProjectCard from '../components/ProjectCard';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/elevator1/1920/1080" 
            alt="Luxury Elevator" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply"></div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 z-10 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-accent text-lg md:text-xl font-bold uppercase tracking-[0.2em] mb-4">
              eg.de.elevators
            </h2>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6">
              نصعد بك إلى<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-400">
                مستويات جديدة
              </span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              شريكك الأول في حلول المصاعد الذكية. نقدم خدمات التصميم، التركيب، والصيانة بأعلى معايير الجودة العالمية في مصر.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/contact" 
                className="bg-accent text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-sky-400 transition-all transform hover:scale-105 shadow-lg shadow-sky-900/30"
              >
                اطلب استشارة مجانية
              </Link>
              <Link 
                to="/portfolio" 
                className="bg-white/10 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all"
              >
                شاهد أعمالنا
              </Link>
            </div>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-accent rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">خدماتنا المتكاملة</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              نغطي دورة حياة المصعد بالكامل لضمان أعلى مستويات الأداء والسلامة والراحة
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group"
              >
                <div className="w-14 h-14 bg-secondary-light rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <service.icon size={32} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{service.title}</h3>
                <p className="text-gray-500 mb-6 text-sm leading-relaxed">
                  {service.description}
                </p>
                <Link to="/services" className="inline-flex items-center text-accent font-semibold text-sm hover:gap-2 transition-all">
                  اقرأ المزيد <ArrowLeft size={16} className="mr-1" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-x-reverse divide-white/10">
            {STATS.map((stat, idx) => (
              <div key={idx} className="p-4">
                <div className="text-4xl md:text-5xl font-black text-accent mb-2 font-mono">
                  {stat.value}
                </div>
                <div className="text-gray-400 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <span className="text-accent font-bold tracking-wider text-sm uppercase">معرض الأعمال</span>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">مشاريع نفخر بها</h2>
            </div>
            <Link to="/portfolio" className="text-primary font-bold border-b-2 border-accent pb-1 hover:text-accent transition-colors">
              عرض كل المشاريع
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PROJECTS.slice(0, 3).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <img 
              src="https://picsum.photos/seed/tech/800/800" 
              alt="Technician working" 
              className="rounded-2xl shadow-2xl"
            />
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">لماذا تختار مصاعد مصر؟</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              نحن نجمع بين الخبرة الهندسية والتكنولوجيا الحديثة لنقدم لك تجربة لا تضاهى. التزامنا بالجودة والسلامة هو ما يميزنا في السوق المصري.
            </p>
            <ul className="space-y-4">
              {[
                "فريق هندسي متخصص ومعتمد",
                "استخدام قطع غيار أصلية 100%",
                "خدمة عملاء ودعم فني 24/7",
                "الالتزام بالمواعيد والجداول الزمنية",
                "أسعار تنافسية وخطط دفع مرنة"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-primary font-medium">
                  <CheckCircle2 className="text-accent shrink-0" size={20} />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Link to="/about" className="bg-primary text-white px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors">
                تعرف علينا أكثر
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-accent relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">جاهز للبدء في مشروعك؟</h2>
          <p className="text-white/90 text-lg mb-10 max-w-2xl mx-auto">
            تواصل معنا اليوم للحصول على استشارة مجانية وعرض سعر مخصص لاحتياجاتك.
          </p>
          <Link 
            to="/contact" 
            className="inline-block bg-white text-accent px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-transform hover:-translate-y-1 shadow-xl"
          >
            تواصل معنا الآن
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;