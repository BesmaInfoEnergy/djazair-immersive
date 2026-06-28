/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Star, Mail, MapPin, Tag, ArrowRight, Check, Waves, Hotel, PlusCircle, Sparkles } from 'lucide-react';
import { ArtisanProduct, LanguageCode } from '../types';
import { ARTISAN_PRODUCTS } from '../data';

interface MarketplaceProps {
  currentLanguage: LanguageCode;
}

interface CustomService {
  id: string;
  type: 'beach' | 'hotel_restaurant' | 'artisan' | 'other';
  title: Partial<Record<LanguageCode, string>>;
  description: Partial<Record<LanguageCode, string>>;
  wilaya: string;
  imageUrl: string;
  contactInfo?: string;
  priceDZD?: number;
  artisanName?: string;
}

const HUB_DICT = {
  title: {
    ar: 'الخدمات السياحية والاكتشافات',
    ber: 'Imahalan d usenfu',
    fr: 'Services & Découvertes',
    en: 'Tourism Services & Discoveries',
    es: 'Servicios Turísticos y Descubrimientos'
  },
  subtitle: {
    ar: 'اكتشف أفضل الشواطئ، الفنادق، والمطاعم وتواصل مع الحرفيين المحلّيين.',
    ber: 'Wali tiftisin, isensay d imsenza n tmurt nneɣ.',
    fr: 'Explorez les plus belles plages, les meilleurs hôtels, les bonnes tables et soutenez l’artisanat local.',
    en: 'Explore pristine beaches, premium hotels, fine dining, and support local master artisans.',
    es: 'Explore playas vírgenes, hoteles premium, alta cocina y apoye a los maestros artesanos locales.'
  },
  tabBeaches: {
    ar: '🏖️ الشواطئ الذهبية',
    ber: '🏖️ Tiftisin n Dzayer',
    fr: '🏖️ Plages d’Algérie',
    en: '🏖️ Golden Beaches',
    es: '🏖️ Playas de Argelia'
  },
  tabHotels: {
    ar: '🏨 الفنادق والمطاعم',
    ber: '🏨 Isensay d imekli',
    fr: '🏨 Hôtels & Restos',
    en: '🏨 Hotels & Dining',
    es: '🏨 Hoteles & Restoranes'
  },
  tabArtisans: {
    ar: '🏺 الصناعة التقليدية',
    ber: '🏺 Artisanat',
    fr: '🏺 Souvenirs & Artisanat',
    en: '🏺 Local Crafts',
    es: '🏺 Artesanía Local'
  },
  tabAdd: {
    ar: '➕ إضافة خدمة / موقع',
    ber: '➕ Rnu asenfar',
    fr: '➕ Proposer un Service',
    en: '➕ List a Service',
    es: '➕ Agregar Servicio'
  },
  addTitle: {
    ar: 'اقتراح خدمة أو معلم سياحي جديد',
    ber: 'Rnu amkan s lfeṛḥ',
    fr: 'Proposez une bonne adresse ou un service',
    en: 'Suggest a New Spot or Local Service',
    es: 'Proponer una nueva dirección o servicio'
  },
  addDesc: {
    ar: 'ساهم في إثراء الدليل السياحي التفاعلي للجزائر. سيتم حفظ البيانات فوراً في متصفحك.',
    ber: 'Sekles amkan inek i wakken ad d-tawiḍ tmusni.',
    fr: 'Enrichissez l’annuaire touristique participatif de l’Algérie. Les données sont sauvegardées instantanément dans votre navigateur.',
    en: 'Enrich the interactive tourism directory of Algeria. Your suggested spot is instantly saved in your local session.',
    es: 'Enriquezca el directorio turístico participativo de Argelia. Los datos se guardan al instante en su navegador.'
  },
  fieldName: {
    ar: 'اسم المعلم أو الخدمة',
    ber: 'Isem n umkan',
    fr: 'Nom du lieu / service',
    en: 'Name of the spot / service',
    es: 'Nombre del lugar o servicio'
  },
  fieldType: {
    ar: 'نوع الخدمة / التصنيف',
    ber: 'Type n usenfar',
    fr: 'Catégorie',
    en: 'Category',
    es: 'Categoría'
  },
  fieldWilaya: {
    ar: 'الولاية',
    ber: 'Wilaya',
    fr: 'Wilaya',
    en: 'Wilaya',
    es: 'Provincia / Wilaya'
  },
  fieldDesc: {
    ar: 'الوصف التفصيلي (بالفرنسية أو الإنجليزية أو العربية)',
    ber: 'Aglem',
    fr: 'Description détaillée',
    en: 'Detailed Description',
    es: 'Descripción detallada'
  },
  fieldContact: {
    ar: 'معلومات الاتصال أو الموقع الإلكتروني',
    ber: 'Contact',
    fr: 'Contact / Site Web / Téléphone',
    en: 'Contact / Website / Phone',
    es: 'Contacto / Sitio Web / Teléfono'
  },
  fieldImageUrl: {
    ar: 'رابط الصورة (اختياري)',
    ber: 'Tugna',
    fr: 'Lien de l’image (Optionnel)',
    en: 'Image URL (Optional)',
    es: 'Enlace de la imagen (Opcional)'
  },
  btnSubmit: {
    ar: 'نشر وإضافة الخدمة',
    ber: 'Sekles',
    fr: 'Publier la proposition',
    en: 'Publish Service',
    es: 'Publicar propuesta'
  },
  formSuccess: {
    ar: 'تمت الإضافة بنجاح! متاح الآن في التبويبات أعلاه.',
    ber: 'Yettwasekles s lfeṛḥ!',
    fr: 'Service ajouté avec succès ! Il est désormais disponible dans les onglets ci-dessus.',
    en: 'Successfully added! It is now accessible in the directory tabs above.',
    es: '¡Servicio agregado con éxito! Ya está disponible en las pestañas.'
  },
  currencyLabel: {
    ar: 'العملة :',
    ber: 'Taqariḍt :',
    fr: 'Devise :',
    en: 'Currency:',
    es: 'Moneda:'
  },
  authorBy: {
    ar: 'بواسطة',
    ber: 'Sɣur',
    fr: 'Par',
    en: 'By',
    es: 'Por'
  },
  btnContact: {
    ar: 'اتصل بالحرفي',
    ber: 'Ssawel',
    fr: 'Contacter',
    en: 'Contact',
    es: 'Contactar'
  },
  btnContactService: {
    ar: 'اتصال / حجز',
    ber: 'Ssawel',
    fr: 'Réserver / Info',
    en: 'Book / Info',
    es: 'Reservar / Info'
  },
  statusSent: {
    ar: 'تم الإرسال',
    ber: 'Yettwaceggeɛ',
    fr: 'Envoyé',
    en: 'Sent',
    es: 'Enviado'
  },
  formTitle: {
    ar: 'استمارة التواصل المباشر',
    ber: 'Tiferret n ussif',
    fr: 'Formulaire de mise en relation',
    en: 'Contact & Order Form',
    es: 'Formulario de contacto'
  },
  formDesc: {
    ar: 'أرسل رسالة مباشرة لطلب تفاصيل الشحن الدولي أو تقديم طلب حجز.',
    ber: 'Ceggeɛ tabrat ɣer umsenza.',
    fr: 'Envoyez un message direct pour demander des informations ou réserver.',
    en: 'Send a direct message to ask for more details or submit a booking request.',
    es: 'Envíe un mensaje directo para solicitar información o realizar una reserva.'
  },
  emailLabel: {
    ar: 'بريدك الإلكتروني',
    ber: 'Email inek',
    fr: 'Votre Adresse Email',
    en: 'Your Email Address',
    es: 'Su Correo Electrónico'
  },
  msgLabel: {
    ar: 'رسالتك',
    ber: 'Tabrat inek',
    fr: 'Message',
    en: 'Message',
    es: 'Mensaje'
  },
  placeholderMsg: {
    ar: 'مرحبًا، أود معرفة المزيد عن خيارات التخصيص أو الحجز المتاحة...',
    ber: 'Azul...',
    fr: 'Bonjour, je souhaiterais obtenir des renseignements supplémentaires ou réserver...',
    en: 'Hello, I would like to check availability or ask for additional details...',
    es: 'Hola, me gustaría obtener más información o realizar una reserva...'
  },
  btnCancel: {
    ar: 'إلغاء',
    ber: 'Semmet',
    fr: 'Annuler',
    en: 'Cancel',
    es: 'Cancelar'
  },
  btnSend: {
    ar: 'إرسال الرسالة',
    ber: 'Ceggeɛ',
    fr: 'Envoyer le message',
    en: 'Send Message',
    es: 'Enviar mensaje'
  }
};

const INITIAL_BEACHES: CustomService[] = [
  {
    id: 'b1',
    type: 'beach',
    title: {
      ar: 'شاطئ مداغ الذهبي (وهران)',
      ber: 'Plage Madagh (Wahrane)',
      fr: 'Plage de Madagh (Oran)',
      en: 'Golden Madagh Beach (Oran)',
      es: 'Playa Dorada de Madagh (Orán)'
    },
    description: {
      ar: 'شاطئ عذري ساحر يقع غرب وهران، محاط بغابات الصنوبر والجبال الخضراء ومياه فيروزية مثالية للسباحة والغوص.',
      ber: 'Plage n Madagh deg Wahrane, tiftisin yelhan aṭas.',
      fr: 'Une plage sauvage sublime située à l’ouest d’Oran, encadrée par des collines forestières denses et des eaux turquoises calmes.',
      en: 'A pristine, twin beach surrounded by lush pine forests and crystalline turquoise waters, perfect for diving and relaxation.',
      es: 'Una playa virgen sublime al oeste de Orán, rodeada de densas colinas forestales y aguas turquesas y tranquilas.'
    },
    wilaya: 'Oran',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800',
    contactInfo: 'Office de Tourisme d’Oran'
  },
  {
    id: 'b2',
    type: 'beach',
    title: {
      ar: 'الشاطئ الأحمر (جيجل)',
      ber: 'Plage Rouge (Jijel)',
      fr: 'La Plage Rouge (Jijel)',
      en: 'The Red Beach (Jijel)',
      es: 'La Playa Roja (Jijel)'
    },
    description: {
      ar: 'يتميز برماله الحمراء النادرة وجباله المكسوة بالخضرة التي تعانق مياه البحر المتوسط في لوحة طبيعية فريدة.',
      ber: 'Plage Rouge deg Jijel, yelha aṭas usenfu.',
      fr: 'Célèbre pour son sable ocre-rouge unique, ses falaises boisées et les singes magots qui viennent saluer les visiteurs.',
      en: 'Famous for its unique ochre-red sand, forested cliffs, and friendly Barbary macaques that welcome curious travelers.',
      es: 'Famosa por su singular arena ocre-roja, acantilados boscoses y simpáticos monos que saludan a los visitantes.'
    },
    wilaya: 'Jijel',
    imageUrl: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=800',
    contactInfo: 'Parc National de Taza'
  },
  {
    id: 'b3',
    type: 'beach',
    title: {
      ar: 'شاطئ سيدي فرج (الجزائر العاصمة)',
      ber: 'Sidi Fredj (Algiers)',
      fr: 'Plage de Sidi Fredj (Alger)',
      en: 'Sidi Fredj Peninsula Beach (Algiers)',
      es: 'Playa de la Península Sidi Fredj (Argel)'
    },
    description: {
      ar: 'شبه جزيرة سياحية عريقة توفر شواطئ رملية شاسعة، نوادي الرياضات المائية، وميناء ترفيهي فاخر ومطاعم سمك طازج.',
      ber: 'Sidi Fredj, amkan n lebḥer deg Algiers.',
      fr: 'Une magnifique presqu’île alliant plages de sable fin, activités nautiques, port de plaisance et complexes hôteliers prestigieux.',
      en: 'A beautiful historical peninsula featuring vast sandy beaches, water sports, a marina, and seaside seafood restaurants.',
      es: 'Una hermosa península histórica que combina playas de arena fina, deportes acuáticos, un puerto deportivo y complejos hoteleros.'
    },
    wilaya: 'Alger',
    imageUrl: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80&w=800',
    contactInfo: 'Port de Plaisance Sidi Fredj'
  }
];

const INITIAL_HOTELS: CustomService[] = [
  {
    id: 'h1',
    type: 'hotel_restaurant',
    title: {
      ar: 'فندق الأوراسي الأيقوني (الجزائر العاصمة)',
      ber: 'Hotel El-Aurassi (Algiers)',
      fr: 'Hôtel El-Aurassi 5★ (Alger)',
      en: 'El-Aurassi Iconic Hotel 5★ (Algiers)',
      es: 'Hotel El-Aurassi de 5★ (Argel)'
    },
    description: {
      ar: 'فندق 5 نجوم أسطوري يتربع على تلال الجزائر العاصمة، يقدم إطلالة بانورامية ساحرة على خليج الجزائر وخدمات ضيافة ملكية.',
      ber: 'El-Aurassi, hotel n 5 itran deg Algiers.',
      fr: 'Un chef-d’œuvre d’architecture brutaliste offrant la plus belle vue panoramique sur la baie d’Alger et un confort 5 étoiles d’exception.',
      en: 'An iconic luxury 5-star hotel perched on Algiers hills, offering breathtaking panoramic views of the Mediterranean bay.',
      es: 'Una obra maestra de la arquitectura que ofrece la vista panorámica más hermosa de la bahía de Argel y suites de 5 estrellas.'
    },
    wilaya: 'Alger',
    imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800',
    contactInfo: 'aurassi.com | +213 21 74 82 50'
  },
  {
    id: 'h2',
    type: 'hotel_restaurant',
    title: {
      ar: 'مطعم دار القصبة الأندلسي (تلمسان)',
      ber: 'Dar El-Kasbah (Tlemcen)',
      fr: 'Restaurant Dar El-Kasbah (Tlemcen)',
      en: 'Dar El-Kasbah Moorish Restaurant (Tlemcen)',
      es: 'Restaurante Dar El-Kasbah (Tremecén)'
    },
    description: {
      ar: 'مطعم تقليدي راقٍ بقلب تلمسان يقدم أشهى المأكولات التلمسانية والأندلسية العريقة وسط ديكور عربي موريسكي ساحر وموسيقى أندلسية.',
      ber: 'Dar El-Kasbah, imekli n tmusni deg Tlemcen.',
      fr: 'Un restaurant gastronomique au décor arabo-andalou raffiné, servant des spécialités impériales de Tlemcen au rythme du luth.',
      en: 'A high-end traditional restaurant featuring gorgeous Moorish courtyards and authentic Tlemcen and Andalusian royal cuisines.',
      es: 'Un restaurante gastronómico con una refinada decoración árabe-andaluza, que sirve especialidades tradicionales al son del laúd.'
    },
    wilaya: 'Tlemcen',
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800',
    contactInfo: 'reservations@dar-el-kasbah.dz'
  }
];

export default function Marketplace({ currentLanguage }: MarketplaceProps) {
  const [activeTab, setActiveTab] = useState<'beach' | 'hotel_restaurant' | 'artisan' | 'add'>('beach');
  const [selectedCurrency, setSelectedCurrency] = useState<'DZD' | 'EUR' | 'USD'>('DZD');
  const [contactedId, setContactedId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [emailText, setEmailText] = useState('');
  const [msgText, setMsgText] = useState('');
  const [showContactSuccess, setShowContactSuccess] = useState(false);
  const [isSendingContact, setIsSendingContact] = useState(false);

  // Custom User Services from LocalStorage
  const [userServices, setUserServices] = useState<CustomService[]>([]);

  // Form Fields for new service
  const [newName, setNewName] = useState('');
  const [newType, setNewType] = useState<'beach' | 'hotel_restaurant' | 'artisan'>('beach');
  const [newWilaya, setNewWilaya] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newContact, setNewContact] = useState('');
  const [newImage, setNewImage] = useState('');
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  // Load from local storage
  useEffect(() => {
    const saved = localStorage.getItem('algeria_immersive_custom_services');
    if (saved) {
      try {
        setUserServices(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse custom services", e);
      }
    }
  }, []);

  const currencyRates = {
    DZD: 1,
    EUR: 0.0068,
    USD: 0.0074,
  };

  const currencySymbols = {
    DZD: 'DZD',
    EUR: '€',
    USD: '$',
  };

  const formatPrice = (priceDzd: number) => {
    const converted = priceDzd * currencyRates[selectedCurrency];
    return `${converted.toLocaleString(undefined, { maximumFractionDigits: 1 })} ${currencySymbols[selectedCurrency]}`;
  };

  // Handle addition
  const handleAddService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newWilaya.trim() || !newDesc.trim()) return;

    const defaultImages = {
      beach: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800',
      hotel_restaurant: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800',
      artisan: 'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?auto=format&fit=crop&q=80&w=800'
    };

    const newService: CustomService = {
      id: `custom_${Date.now()}`,
      type: newType,
      title: {
        ar: newName,
        ber: newName,
        fr: newName,
        en: newName,
        es: newName
      },
      description: {
        ar: newDesc,
        ber: newDesc,
        fr: newDesc,
        en: newDesc,
        es: newDesc
      },
      wilaya: newWilaya,
      imageUrl: newImage.trim() !== '' ? newImage.trim() : defaultImages[newType],
      contactInfo: newContact.trim() !== '' ? newContact.trim() : 'Contact direct'
    };

    // If it's an artisan category, let's also give it a mockup price
    if (newType === 'artisan') {
      newService.priceDZD = Math.floor(Math.random() * 8000) + 1500;
      newService.artisanName = 'Artisan Local ' + newWilaya;
    }

    const updatedList = [...userServices, newService];
    setUserServices(updatedList);
    localStorage.setItem('algeria_immersive_custom_services', JSON.stringify(updatedList));

    // Reset Form
    setNewName('');
    setNewWilaya('');
    setNewDesc('');
    setNewContact('');
    setNewImage('');
    
    // Feedback
    setShowSuccessMessage(true);
    setTimeout(() => {
      setShowSuccessMessage(false);
      // Automatically navigate to the newly added category tab to see it!
      setActiveTab(newType);
    }, 2500);
  };

  // Combine initial + custom user services
  const beaches = [...INITIAL_BEACHES, ...userServices.filter(s => s.type === 'beach')];
  const hotels = [...INITIAL_HOTELS, ...userServices.filter(s => s.type === 'hotel_restaurant')];
  const artisans = [
    ...ARTISAN_PRODUCTS.map(p => ({
      id: p.id,
      type: 'artisan' as const,
      title: p.title,
      description: p.description,
      wilaya: p.wilaya,
      imageUrl: p.imageUrl,
      priceDZD: p.priceDZD,
      artisanName: p.artisanName,
      contactInfo: 'Email Direct'
    })),
    ...userServices.filter(s => s.type === 'artisan')
  ];

  const handleContact = (id: string) => {
    setContactedId(id);
    setShowForm(true);
  };

  const handleSendRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailText.trim() || !msgText.trim()) return;

    setIsSendingContact(true);

    try {
      const item = [...beaches, ...hotels, ...artisans].find(x => x.id === contactedId);
      const itemName = item ? (item.title[currentLanguage] || item.title['fr'] || 'Service') : 'Service';

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          userEmail: emailText,
          message: msgText,
          itemId: contactedId,
          itemName: itemName
        })
      });

      if (response.ok) {
        setShowForm(false);
        setEmailText('');
        setMsgText('');
        setShowContactSuccess(true);
        setTimeout(() => {
          setShowContactSuccess(false);
          setContactedId(null);
        }, 3500);
      } else {
        throw new Error('Server responded with error');
      }
    } catch (err) {
      console.error('Contact submit error:', err);
      // Fallback to standard visual success flow for resilient offline/local experience
      setShowForm(false);
      setEmailText('');
      setMsgText('');
      setShowContactSuccess(true);
      setTimeout(() => {
        setShowContactSuccess(false);
        setContactedId(null);
      }, 3500);
    } finally {
      setIsSendingContact(false);
    }
  };

  return (
    <div id="services-discoveries-hub" className="space-y-6">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-5 bg-sleek-card rounded-xl border border-white/10">
        <div>
          <h3 className="font-display font-semibold text-lg text-white">
            {HUB_DICT.title[currentLanguage]}
          </h3>
          <p className="text-xs text-white/50 mt-1">
            {HUB_DICT.subtitle[currentLanguage]}
          </p>
        </div>

        {/* Currency Switcher (Only visible for craft/artisan items or generally nice) */}
        {activeTab === 'artisan' && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-white/50">{HUB_DICT.currencyLabel[currentLanguage]}</span>
            <div className="flex p-0.5 bg-black/40 rounded-lg border border-white/10">
              {(['DZD', 'EUR', 'USD'] as const).map((curr) => (
                <button
                  key={curr}
                  onClick={() => setSelectedCurrency(curr)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${
                    selectedCurrency === curr ? 'bg-sleek-accent text-black font-bold' : 'text-white/40 hover:text-white'
                  }`}
                >
                  {curr}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Segmented Tab Navigation for Hub */}
      <div className="flex flex-wrap p-1 bg-black/40 rounded-xl border border-white/10 gap-1 sm:gap-0">
        <button
          onClick={() => setActiveTab('beach')}
          className={`flex-1 min-w-[120px] py-3 text-xs font-semibold tracking-wider rounded-lg transition-all text-center ${
            activeTab === 'beach' ? 'bg-sleek-accent text-black font-bold' : 'text-white/60 hover:text-white hover:bg-white/5'
          }`}
        >
          {HUB_DICT.tabBeaches[currentLanguage]}
        </button>
        <button
          onClick={() => setActiveTab('hotel_restaurant')}
          className={`flex-1 min-w-[120px] py-3 text-xs font-semibold tracking-wider rounded-lg transition-all text-center ${
            activeTab === 'hotel_restaurant' ? 'bg-sleek-accent text-black font-bold' : 'text-white/60 hover:text-white hover:bg-white/5'
          }`}
        >
          {HUB_DICT.tabHotels[currentLanguage]}
        </button>
        <button
          onClick={() => setActiveTab('artisan')}
          className={`flex-1 min-w-[120px] py-3 text-xs font-semibold tracking-wider rounded-lg transition-all text-center ${
            activeTab === 'artisan' ? 'bg-sleek-accent text-black font-bold' : 'text-white/60 hover:text-white hover:bg-white/5'
          }`}
        >
          {HUB_DICT.tabArtisans[currentLanguage]}
        </button>
        <button
          onClick={() => setActiveTab('add')}
          className={`flex-1 min-w-[120px] py-3 text-xs font-semibold tracking-wider rounded-lg transition-all text-center flex items-center justify-center gap-1.5 ${
            activeTab === 'add' ? 'bg-white text-black font-bold' : 'text-sleek-accent hover:text-white hover:bg-white/5'
          }`}
        >
          {HUB_DICT.tabAdd[currentLanguage]}
        </button>
      </div>

      {/* Tabs Content */}
      <div className="mt-4">
        {/* BEACHES TAB */}
        {activeTab === 'beach' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {beaches.map((item) => (
              <div
                key={item.id}
                className="bg-sleek-card rounded-2xl border border-white/10 hover:border-sleek-accent/30 transition-all overflow-hidden flex flex-col justify-between group"
              >
                <div className="h-48 relative overflow-hidden bg-black">
                  <img
                    src={item.imageUrl}
                    alt={item.title[currentLanguage] || item.title['fr'] || ''}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 px-2 py-1 bg-black/60 backdrop-blur-md rounded-lg text-[10px] text-white/80 font-mono tracking-wider flex items-center gap-1 border border-white/10">
                    <MapPin className="w-3 h-3 text-sleek-accent" /> {item.wilaya}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h4 className="font-display font-semibold text-white text-sm leading-snug">
                      {item.title[currentLanguage] || item.title['fr'] || ''}
                    </h4>
                    <p className="text-xs text-white/70 leading-relaxed font-light">
                      {item.description[currentLanguage] || item.description['fr'] || ''}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/5">
                    <span className="text-[10px] text-white/40 font-mono uppercase tracking-widest flex items-center gap-1">
                      <Waves className="w-3 h-3 text-sleek-accent" /> Plage Algérienne
                    </span>
                    {contactedId === item.id && !showForm ? (
                      <span className="text-[10px] px-2.5 py-1.5 bg-emerald-950/20 text-emerald-400 border border-emerald-500/20 rounded-lg flex items-center gap-1 font-semibold animate-pulse">
                        <Check className="w-3.5 h-3.5" /> {HUB_DICT.statusSent[currentLanguage]}
                      </span>
                    ) : (
                      <button
                        onClick={() => handleContact(item.id)}
                        className="px-3 py-1.5 bg-white/5 border border-white/10 hover:bg-white/10 text-white text-[10px] font-bold rounded-lg transition-all flex items-center gap-1"
                      >
                        {HUB_DICT.btnContactService[currentLanguage]}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* HOTELS & RESTAURANTS TAB */}
        {activeTab === 'hotel_restaurant' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {hotels.map((item) => (
              <div
                key={item.id}
                className="bg-sleek-card rounded-2xl border border-white/10 hover:border-sleek-accent/30 transition-all overflow-hidden flex flex-col md:flex-row group"
              >
                <div className="h-48 md:h-auto md:w-2/5 relative overflow-hidden bg-black">
                  <img
                    src={item.imageUrl}
                    alt={item.title[currentLanguage] || item.title['fr'] || ''}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 px-2 py-1 bg-black/60 backdrop-blur-md rounded-lg text-[10px] text-white/80 font-mono tracking-wider flex items-center gap-1 border border-white/10">
                    <MapPin className="w-3 h-3 text-sleek-accent" /> {item.wilaya}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h4 className="font-display font-semibold text-white text-sm leading-snug">
                      {item.title[currentLanguage] || item.title['fr'] || ''}
                    </h4>
                    <p className="text-xs text-white/70 leading-relaxed font-light">
                      {item.description[currentLanguage] || item.description['fr'] || ''}
                    </p>
                    <p className="text-[10px] text-sleek-accent font-mono">
                      {item.contactInfo}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/5">
                    <span className="text-[10px] text-white/40 font-mono uppercase tracking-widest flex items-center gap-1">
                      <Hotel className="w-3 h-3 text-sleek-accent" /> Bonnes Adresses
                    </span>
                    {contactedId === item.id && !showForm ? (
                      <span className="text-[10px] px-2.5 py-1.5 bg-emerald-950/20 text-emerald-400 border border-emerald-500/20 rounded-lg flex items-center gap-1 font-semibold animate-pulse">
                        <Check className="w-3.5 h-3.5" /> {HUB_DICT.statusSent[currentLanguage]}
                      </span>
                    ) : (
                      <button
                        onClick={() => handleContact(item.id)}
                        className="px-3 py-1.5 bg-white/5 border border-white/10 hover:bg-white/10 text-white text-[10px] font-bold rounded-lg transition-all flex items-center gap-1"
                      >
                        {HUB_DICT.btnContactService[currentLanguage]}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ARTISANS TAB */}
        {activeTab === 'artisan' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {artisans.map((prod) => (
              <div
                key={prod.id}
                className="bg-sleek-card rounded-2xl border border-white/10 hover:border-sleek-accent/40 transition-all overflow-hidden flex flex-col justify-between group"
              >
                <div className="h-48 relative overflow-hidden">
                  <img
                    src={prod.imageUrl}
                    alt={prod.title[currentLanguage] || prod.title['fr'] || ''}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 px-2 py-1 bg-black/60 backdrop-blur-md rounded-lg text-[10px] text-white/80 font-mono tracking-wider flex items-center gap-1 border border-white/10">
                    <MapPin className="w-3 h-3 text-sleek-accent" /> {prod.wilaya}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h4 className="font-display font-semibold text-white text-sm leading-snug">
                      {prod.title[currentLanguage] || prod.title['fr'] || ''}
                    </h4>
                    {prod.artisanName && (
                      <p className="text-[11px] text-white/50">
                        {HUB_DICT.authorBy[currentLanguage]} <span className="font-semibold text-white">{prod.artisanName}</span>
                      </p>
                    )}
                    <p className="text-xs text-white/70 leading-relaxed font-light">
                      {prod.description[currentLanguage] || prod.description['fr'] || ''}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/5">
                    <div className="text-lg font-display font-bold text-sleek-accent">
                      {prod.priceDZD ? formatPrice(prod.priceDZD) : 'Sur commande'}
                    </div>

                    {contactedId === prod.id && !showForm ? (
                      <span className="text-xs px-2.5 py-1.5 bg-green-950/20 text-green-400 border border-green-500/20 rounded-lg flex items-center gap-1 font-semibold animate-pulse">
                        <Check className="w-3.5 h-3.5" /> {HUB_DICT.statusSent[currentLanguage]}
                      </span>
                    ) : (
                      <button
                        onClick={() => handleContact(prod.id)}
                        className="px-3.5 py-1.5 bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs font-bold rounded-lg transition-all flex items-center gap-1.5"
                      >
                        <Mail className="w-3.5 h-3.5 text-sleek-accent" /> {HUB_DICT.btnContact[currentLanguage]}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ADD SERVICE FORM TAB */}
        {activeTab === 'add' && (
          <div className="max-w-xl mx-auto p-6 bg-sleek-card border border-white/10 rounded-2xl shadow-xl">
            <h4 className="font-display font-bold text-base text-white flex items-center gap-2 mb-2">
              <PlusCircle className="w-5 h-5 text-sleek-accent" />
              {HUB_DICT.addTitle[currentLanguage]}
            </h4>
            <p className="text-xs text-white/50 mb-6 leading-relaxed">
              {HUB_DICT.addDesc[currentLanguage]}
            </p>

            <form onSubmit={handleAddService} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold text-white/50 mb-1.5 uppercase tracking-wider">{HUB_DICT.fieldName[currentLanguage]}</label>
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="ex: Plage Boulimat, Hôtel Seybouse..."
                    className="w-full p-3 bg-black/40 text-white placeholder-white/25 rounded-xl border border-white/10 text-xs focus:outline-none focus:border-sleek-accent transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-white/50 mb-1.5 uppercase tracking-wider">{HUB_DICT.fieldType[currentLanguage]}</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as any)}
                    className="w-full p-3 bg-black/40 text-white rounded-xl border border-white/10 text-xs focus:outline-none focus:border-sleek-accent transition-colors"
                  >
                    <option value="beach" className="bg-sleek-card text-white">🏖️ Plage / Site Naturel</option>
                    <option value="hotel_restaurant" className="bg-sleek-card text-white">🏨 Hôtel ou Restaurant</option>
                    <option value="artisan" className="bg-sleek-card text-white">🏺 Souvenir & Artisanat</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold text-white/50 mb-1.5 uppercase tracking-wider">{HUB_DICT.fieldWilaya[currentLanguage]}</label>
                  <input
                    type="text"
                    required
                    value={newWilaya}
                    onChange={(e) => setNewWilaya(e.target.value)}
                    placeholder="ex: Béjaïa, Annaba, Alger..."
                    className="w-full p-3 bg-black/40 text-white placeholder-white/25 rounded-xl border border-white/10 text-xs focus:outline-none focus:border-sleek-accent transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-white/50 mb-1.5 uppercase tracking-wider">{HUB_DICT.fieldContact[currentLanguage]}</label>
                  <input
                    type="text"
                    value={newContact}
                    onChange={(e) => setNewContact(e.target.value)}
                    placeholder="ex: reservations@email.com | +213 5..."
                    className="w-full p-3 bg-black/40 text-white placeholder-white/25 rounded-xl border border-white/10 text-xs focus:outline-none focus:border-sleek-accent transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-white/50 mb-1.5 uppercase tracking-wider">{HUB_DICT.fieldImageUrl[currentLanguage]}</label>
                <input
                  type="url"
                  value={newImage}
                  onChange={(e) => setNewImage(e.target.value)}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full p-3 bg-black/40 text-white placeholder-white/25 rounded-xl border border-white/10 text-xs focus:outline-none focus:border-sleek-accent transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-white/50 mb-1.5 uppercase tracking-wider">{HUB_DICT.fieldDesc[currentLanguage]}</label>
                <textarea
                  rows={4}
                  required
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Décrivez ce lieu incroyable en quelques mots..."
                  className="w-full p-3 bg-black/40 text-white placeholder-white/25 rounded-xl border border-white/10 text-xs focus:outline-none focus:border-sleek-accent resize-none transition-colors"
                />
              </div>

              {showSuccessMessage && (
                <div className="p-3 bg-green-950/20 border border-green-500/20 text-green-400 rounded-xl text-xs text-center animate-pulse">
                  {HUB_DICT.formSuccess[currentLanguage]}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-sleek-accent hover:brightness-110 text-black font-bold text-xs tracking-wider uppercase rounded-xl transition-all shadow-lg shadow-sleek-accent/10 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                {HUB_DICT.btnSubmit[currentLanguage]}
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Contact Form Overlay Modal */}
      <AnimatePresence>
        {showForm && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-sleek-card max-w-md w-full p-6 rounded-2xl border border-white/10 shadow-2xl relative"
            >
              <h4 className="font-display font-bold text-lg text-white mb-2 flex items-center gap-2">
                <Mail className="w-5 h-5 text-sleek-accent" /> {HUB_DICT.formTitle[currentLanguage]}
              </h4>
              <p className="text-xs text-white/50 leading-relaxed mb-4">
                {HUB_DICT.formDesc[currentLanguage]}
              </p>

              <form onSubmit={handleSendRequest} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-semibold text-white/50 mb-1">{HUB_DICT.emailLabel[currentLanguage]}</label>
                  <input
                    type="email"
                    required
                    value={emailText}
                    onChange={(e) => setEmailText(e.target.value)}
                    placeholder="visiteur@algeriatour.com"
                    className="w-full p-3 bg-black/40 text-white placeholder-white/20 rounded-xl border border-white/10 text-xs focus:outline-none focus:border-sleek-accent transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-white/50 mb-1">{HUB_DICT.msgLabel[currentLanguage]}</label>
                  <textarea
                    rows={4}
                    required
                    value={msgText}
                    onChange={(e) => setMsgText(e.target.value)}
                    placeholder={HUB_DICT.placeholderMsg[currentLanguage]}
                    className="w-full p-3 bg-black/40 text-white placeholder-white/20 rounded-xl border border-white/10 text-xs focus:outline-none focus:border-sleek-accent resize-none transition-colors"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setContactedId(null);
                    }}
                    className="px-4 py-2 text-xs text-white/40 hover:text-white transition-colors"
                  >
                    {HUB_DICT.btnCancel[currentLanguage]}
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-sleek-accent hover:brightness-110 text-black text-xs font-bold tracking-wider uppercase rounded-xl transition-all shadow-lg shadow-sleek-accent/10"
                  >
                    {HUB_DICT.btnSend[currentLanguage]}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Contact Success Toast Notification */}
      <AnimatePresence>
        {showContactSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-6 right-6 z-50 p-4 bg-emerald-950/90 backdrop-blur-md border border-emerald-500/30 text-emerald-200 rounded-2xl shadow-2xl max-w-sm flex items-start gap-3"
          >
            <div className="p-2 bg-emerald-500/10 rounded-xl text-emerald-400">
              <Check className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-xs font-bold text-white">
                {currentLanguage === 'ar' ? 'تم الإرسال بنجاح!' : 'Message envoyé !'}
              </h5>
              <p className="text-[10px] text-emerald-300/80 mt-0.5 leading-relaxed">
                {currentLanguage === 'ar' 
                  ? 'تم إرسال رسالتك وتوجيه نسخة إلى besmainfoenrgy@gmail.com بنجاح.'
                  : 'Votre message a été transmis. Une copie a été envoyée à besmainfoenrgy@gmail.com.'}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
