import React from 'react';
import { Target, Eye, Award, Users } from 'lucide-react';
import { COMPANY_NAME_AR } from '../constants';

const About: React.FC = () => {
  return (
    <div className="pt-24 pb-20">
      {/* Intro */}
      <div className="container mx-auto px-4 mb-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8">من نحن</h1>
          <p className="text-xl text-gray-600 leading-relaxed mb-12">
            شركة <span className="text-accent font-bold">{COMPANY_NAME_AR}</span> هي شركة رائدة في مجال المصاعد والسلالم الكهربائية في مصر. منذ تأسيسنا، ونحن ملتزمون بتقديم حلول نقل عمودي تجمع بين أحدث التقنيات العالمية والخبرة المحلية العميقة، لضمان راحة وسلامة عملائنا في كل رحلة صعود أو هبوط.
          </p>
          <img 
            src="https://picsum.photos/seed/team/1200/600" 
            alt="Our Team" 
            className="w-full rounded-2xl shadow-xl"
          />
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="bg-primary text-white py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-white/5 p-8 rounded-2xl border border-white/10 text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <Target size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">رسالتنا</h3>
              <p className="text-gray-300 leading-relaxed">
                تقديم حلول مصاعد مبتكرة وآمنة تتجاوز توقعات العملاء، مع الالتزام بالتميز في خدمات ما بعد البيع والصيانة.
              </p>
            </div>
            
            <div className="bg-white/5 p-8 rounded-2xl border border-white/10 text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <Eye size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">رؤيتنا</h3>
              <p className="text-gray-300 leading-relaxed">
                أن نكون الخيار الأول والموثوق لحلول المصاعد في مصر والشرق الأوسط، من خلال ريادة التكنولوجيا والاستدامة.
              </p>
            </div>

            <div className="bg-white/5 p-8 rounded-2xl border border-white/10 text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <Award size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">قيمنا</h3>
              <p className="text-gray-300 leading-relaxed">
                السلامة أولاً، الجودة، النزاهة في التعامل، والابتكار المستمر لتلبية احتياجات السوق المتغيرة.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Team/Story Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold text-primary mb-6">فريقنا وخبراتنا</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              يضم فريقنا نخبة من أفضل المهندسين والفنيين المدربين على أعلى مستوى. نؤمن بأن العنصر البشري هو أساس نجاحنا، لذا نستثمر باستمرار في تدريب وتطوير كوادرنا ليكونوا على دراية بأحدث تقنيات المصاعد وأنظمة الأمان العالمية.
            </p>
            <div className="flex gap-8 mt-8">
              <div>
                <span className="block text-4xl font-bold text-accent mb-1">+15</span>
                <span className="text-gray-500 text-sm">سنة خبرة</span>
              </div>
              <div>
                <span className="block text-4xl font-bold text-accent mb-1">+50</span>
                <span className="text-gray-500 text-sm">محترف</span>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 grid grid-cols-2 gap-4">
             <img src="https://picsum.photos/seed/eng1/400/500" className="rounded-xl shadow-lg mt-8" alt="Engineer" />
             <img src="https://picsum.photos/seed/eng2/400/500" className="rounded-xl shadow-lg mb-8" alt="Technician" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;