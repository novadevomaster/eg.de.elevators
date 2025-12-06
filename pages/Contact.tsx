import React from 'react';
import { useForm } from 'react-hook-form';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { COMPANY_NAME_AR } from '../constants';

type FormData = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

const Contact: React.FC = () => {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log(data);
    alert('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.');
    reset();
  };

  return (
    <div className="pt-24 pb-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">اتصل بنا</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            نحن هنا للإجابة على استفساراتك. سواء كنت ترغب في تركيب مصعد جديد، صيانة، أو تحديث، فريقنا جاهز لخدمتك.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-primary mb-6">بيانات التواصل</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-accent/10 p-3 rounded-lg text-accent">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">المقر الرئيسي</h4>
                    <p className="text-gray-500 text-sm mt-1">١٢٣ شارع التسعين الشمالي،<br/> التجمع الخامس، القاهرة الجديدة</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-accent/10 p-3 rounded-lg text-accent">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">الهاتف</h4>
                    <p className="text-gray-500 text-sm mt-1" dir="ltr">+20 100 123 4567</p>
                    <p className="text-gray-500 text-sm" dir="ltr">+20 2 2345 6789</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-accent/10 p-3 rounded-lg text-accent">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">البريد الإلكتروني</h4>
                    <p className="text-gray-500 text-sm mt-1">info@eg-elevators.com</p>
                    <p className="text-gray-500 text-sm">sales@eg-elevators.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary p-8 rounded-2xl shadow-lg text-white">
              <h3 className="text-xl font-bold mb-4">ساعات العمل</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex justify-between">
                  <span>الأحد - الخميس</span>
                  <span>9:00 ص - 6:00 م</span>
                </li>
                <li className="flex justify-between">
                  <span>الجمعة</span>
                  <span>مغلق</span>
                </li>
                <li className="flex justify-between">
                  <span>السبت</span>
                  <span>10:00 ص - 4:00 م</span>
                </li>
              </ul>
              <div className="mt-6 pt-6 border-t border-white/20">
                <p className="text-sm font-semibold text-accent">خدمة الطوارئ متاحة 24/7</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-primary mb-8">أرسل لنا رسالة</h3>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">الاسم بالكامل</label>
                    <input 
                      {...register("name", { required: "الاسم مطلوب" })}
                      className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors"
                      placeholder="محمد أحمد"
                    />
                    {errors.name && <span className="text-red-500 text-xs mt-1">{errors.name.message}</span>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">البريد الإلكتروني</label>
                    <input 
                      type="email"
                      {...register("email", { required: "البريد الإلكتروني مطلوب" })}
                      className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors"
                      placeholder="example@mail.com"
                    />
                    {errors.email && <span className="text-red-500 text-xs mt-1">{errors.email.message}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">رقم الهاتف</label>
                    <input 
                      {...register("phone", { required: "رقم الهاتف مطلوب" })}
                      className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors"
                      placeholder="01xxxxxxxxx"
                    />
                     {errors.phone && <span className="text-red-500 text-xs mt-1">{errors.phone.message}</span>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">نوع الخدمة</label>
                    <select 
                      {...register("subject")}
                      className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors"
                    >
                      <option value="installation">تركيب مصعد جديد</option>
                      <option value="maintenance">صيانة دورية / طارئة</option>
                      <option value="modernization">تحديث وتطوير</option>
                      <option value="other">استفسار عام</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">الرسالة</label>
                  <textarea 
                    {...register("message", { required: "الرسالة مطلوبة" })}
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors"
                    placeholder="اكتب تفاصيل طلبك هنا..."
                  ></textarea>
                   {errors.message && <span className="text-red-500 text-xs mt-1">{errors.message.message}</span>}
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-accent hover:bg-sky-500 text-white font-bold py-4 rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-sky-900/10"
                >
                  {isSubmitting ? 'جاري الإرسال...' : (
                    <>
                      إرسال الطلب <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;