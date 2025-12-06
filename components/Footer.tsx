import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpCircle, Mail, MapPin, Phone, Facebook, Linkedin, Instagram } from 'lucide-react';
import { COMPANY_NAME, COMPANY_NAME_AR, NAVIGATION_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-gray-300 pt-16 pb-8 border-t border-gray-800">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-2 mb-6 text-white">
              <ArrowUpCircle size={32} className="text-accent" />
              <div>
                <h3 className="text-xl font-bold">{COMPANY_NAME_AR}</h3>
                <p className="text-xs text-gray-400">{COMPANY_NAME}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-6 text-gray-400">
              نقدم حلول مصاعد متكاملة تجمع بين الأمان، الفخامة، والتكنولوجيا الحديثة. شريكك الموثوق في مشاريع البناء والتطوير في مصر.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-accent hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-accent hover:text-white transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-accent hover:text-white transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-lg font-bold mb-6 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:right-0 after:w-12 after:h-1 after:bg-accent">
              روابط سريعة
            </h4>
            <ul className="flex flex-col gap-3">
              {NAVIGATION_LINKS.map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="hover:text-accent transition-colors flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white text-lg font-bold mb-6 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:right-0 after:w-12 after:h-1 after:bg-accent">
              خدماتنا
            </h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li>تركيب المصاعد السكنية والتجارية</li>
              <li>عقود الصيانة الدورية</li>
              <li>تحديث وتطوير الأنظمة</li>
              <li>استشارات هندسية وتراخيص</li>
              <li>حلول لذوي الهمم</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white text-lg font-bold mb-6 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:right-0 after:w-12 after:h-1 after:bg-accent">
              تواصل معنا
            </h4>
            <ul className="flex flex-col gap-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="text-accent shrink-0 mt-1" size={18} />
                <span>١٢٣ شارع التسعين الشمالي، التجمع الخامس، القاهرة الجديدة</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-accent shrink-0" size={18} />
                <span dir="ltr">+20 100 123 4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-accent shrink-0" size={18} />
                <span>info@eg-elevators.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} {COMPANY_NAME_AR} ({COMPANY_NAME}). جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;