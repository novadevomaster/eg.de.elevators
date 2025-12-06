import React from 'react';
import { motion } from 'framer-motion';
import { SERVICES } from '../constants';
import { Check } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">خدماتنا</h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            نقدم مجموعة شاملة من الخدمات لتلبية كافة احتياجاتك في مجال المصاعد، من التصميم الأولي وحتى الصيانة الدورية.
          </p>
        </div>

        <div className="space-y-20">
          {SERVICES.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}
            >
              {/* Image Side */}
              <div className="w-full lg:w-1/2">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[400px]">
                  <img 
                    src={`https://picsum.photos/seed/srv${index}/800/600`} 
                    alt={service.title} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-primary/20 hover:bg-transparent transition-colors duration-500"></div>
                  <div className="absolute top-4 right-4 bg-white p-3 rounded-xl shadow-lg text-accent">
                    <service.icon size={32} />
                  </div>
                </div>
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-1/2">
                <h2 className="text-3xl font-bold text-primary mb-4">{service.title}</h2>
                <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                  {service.description} بالإضافة إلى ذلك، نضمن تطبيق أعلى معايير الجودة العالمية في كل خطوة، مما يوفر لك راحة البال وأداءً متميزاً يدوم طويلاً.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {service.details.map((detail, idx) => (
                    <div key={idx} className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg border border-gray-100">
                      <div className="mt-1 bg-accent/10 p-1 rounded-full">
                        <Check size={14} className="text-accent" />
                      </div>
                      <span className="text-gray-700 font-medium text-sm">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;