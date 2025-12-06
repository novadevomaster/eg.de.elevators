import { 
  Ruler, 
  Wrench, 
  RefreshCw, 
  ShieldCheck, 
  Building2, 
  Briefcase, 
  Stethoscope, 
  Factory 
} from 'lucide-react';
import { ServiceItem, Project, Stat } from './types';

export const COMPANY_NAME = "eg.de.elevators";
export const COMPANY_NAME_AR = "مصاعد مصر";

export const NAVIGATION_LINKS = [
  { name: 'الرئيسية', path: '/' },
  { name: 'خدماتنا', path: '/services' },
  { name: 'أعمالنا', path: '/portfolio' },
  { name: 'عن الشركة', path: '/about' },
  { name: 'اتصل بنا', path: '/contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'design-installation',
    title: 'التصميم والتركيب',
    description: 'حلول مخصصة لجميع أنواع المباني مع مراعاة الجماليات والكفاءة.',
    icon: Ruler,
    details: [
      'مصاعد الركاب (Passenger Elevators)',
      'مصاعد البضائع (Freight Elevators)',
      'المصاعد البانورامية (Panoramic)',
      'مصاعد المستشفيات (Bed Elevators)',
      'مصاعد الطعام والخدمة (Dumbwaiters)',
      'مصاعد الكراسي المتحركة'
    ]
  },
  {
    id: 'maintenance',
    title: 'الصيانة والعقود',
    description: 'عقود صيانة دورية ووقائية لضمان استمرارية العمل بأمان.',
    icon: Wrench,
    details: [
      'عقود صيانة وقائية (شهرية/ربع سنوية)',
      'خدمة طوارئ 24/7',
      'تشخيص وإصلاح فوري للأعطال',
      'قطع غيار أصلية ومعتمدة'
    ]
  },
  {
    id: 'modernization',
    title: 'التحديث والتطوير',
    description: 'تجديد المصاعد القديمة لتواكب التكنولوجيا الحديثة ومعايير الأمان.',
    icon: RefreshCw,
    details: [
      'تحديث أنظمة التحكم (Control)',
      'تجديد الكبائن والديكور الداخلي',
      'تركيب أنظمة أمان حديثة (ARD)',
      'تحسين كفاءة استهلاك الطاقة'
    ]
  },
  {
    id: 'safety',
    title: 'السلامة والامتثال',
    description: 'ضمان أعلى معايير الأمان ومساعدتك في التراخيص الحكومية.',
    icon: ShieldCheck,
    details: [
      'اختبارات الجودة والسلامة الشاملة',
      'استخراج تراخيص المصاعد',
      'تدريب موظفي المبنى على الطوارئ',
      'الامتثال للأكواد المصرية والدولية'
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'برج النيل بلازا',
    category: 'سكني',
    location: 'الزمالك، القاهرة',
    image: 'https://picsum.photos/id/122/800/600',
  },
  {
    id: 'p2',
    title: 'مول كايرو جيت',
    category: 'تجاري',
    location: 'الشيخ زايد',
    image: 'https://picsum.photos/id/192/800/600',
  },
  {
    id: 'p3',
    title: 'مستشفى الشفاء الدولي',
    category: 'طبي',
    location: 'مدينة نصر',
    image: 'https://picsum.photos/id/48/800/600',
  },
  {
    id: 'p4',
    title: 'مجمع المصانع الحديثة',
    category: 'صناعي',
    location: 'العاشر من رمضان',
    image: 'https://picsum.photos/id/347/800/600',
  },
  {
    id: 'p5',
    title: 'فندق رويال فيو',
    category: 'تجاري',
    location: 'الغردقة',
    image: 'https://picsum.photos/id/238/800/600',
  },
  {
    id: 'p6',
    title: 'كمبوند الياسمين',
    category: 'سكني',
    location: 'القاهرة الجديدة',
    image: 'https://picsum.photos/id/59/800/600',
  }
];

export const STATS: Stat[] = [
  { label: 'مشروع ناجح', value: '+500' },
  { label: 'عميل راضٍ', value: '100%' },
  { label: 'سنة خبرة', value: '+15' },
  { label: 'فريق متخصص', value: '+50' },
];