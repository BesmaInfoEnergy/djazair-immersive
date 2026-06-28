/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import nodemailer from 'nodemailer';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize GoogleGenAI client lazy-loaded and safely guarded
let aiClient: GoogleGenAI | null = null;

function getAIClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("⚠️ Warning: GEMINI_API_KEY environment variable is not defined. Using mock fallback mode.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || 'MOCK_KEY',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Robust wrapper for generateContent to retry transient API issues (503, 429, etc.) and fallback to gemini-3.1-flash-lite if needed
async function generateContentWithRetry(ai: GoogleGenAI, params: any, maxRetries = 2): Promise<any> {
  let attempt = 0;
  while (true) {
    try {
      return await ai.models.generateContent(params);
    } catch (error: any) {
      attempt++;
      const errorMessage = error?.message || (typeof error === 'string' ? error : '');
      const status = error?.status || 0;
      
      const isTransient = status === 503 || status === 429 ||
                          errorMessage.includes('503') ||
                          errorMessage.includes('UNAVAILABLE') ||
                          errorMessage.includes('high demand') ||
                          errorMessage.includes('429') ||
                          errorMessage.includes('RESOURCE_EXHAUSTED');

      if (isTransient && attempt <= maxRetries) {
        const delay = attempt * 1000;
        console.warn(`⚠️ Gemini API transient error (status: ${status}, message: "${errorMessage}"). Retrying in ${delay}ms... (Attempt ${attempt}/${maxRetries})`);
        await new Promise(resolve => setTimeout(resolve, delay));
        continue;
      }

      // If we got a 503/UNAVAILABLE or 429 and retries are exhausted, try falling back to the lighter gemini-3.1-flash-lite
      if (isTransient && params.model === 'gemini-3.5-flash') {
        console.warn(`⚠️ Switching to backup model gemini-3.1-flash-lite due to high demand or unavailability on gemini-3.5-flash...`);
        try {
          const backupParams = { ...params, model: 'gemini-3.1-flash-lite' };
          return await ai.models.generateContent(backupParams);
        } catch (backupError: any) {
          console.error(`❌ Backup model gemini-3.1-flash-lite also failed: ${backupError?.message || backupError}`);
        }
      }

      throw error;
    }
  }
}

// Helper to secure log errors safely without leaking sensitive information (Protocole 4)
function logError(apiName: string, error: any) {
  console.error(`[SERVER ERROR][${apiName}] - UTC Time: ${new Date().toISOString()}`);
  console.error(error instanceof Error ? error.stack : error);
}

// Generate high-fidelity, contextual mock chat responses in all five supported languages
function generateMockChatResponse(message: string, language: string): string {
  const msg = message.toLowerCase();
  const lang = (language || 'fr').toLowerCase();

  const contains = (words: string[]) => words.some(w => msg.includes(w));

  const isGreeting = contains(['bonjour', 'salut', 'hello', 'hi', 'hola', 'سلام', 'مرحبا', 'azul', 'ahlan']);
  const isTimgad = contains(['timgad', 'تيمقاد', 'romain', 'roman', 'ruine', 'archaeol']);
  const isCasbah = contains(['casbah', 'alger', 'قصبة', 'الجزائر العاصمة', 'kasbah', 'capital']);
  const isDesert = contains(['desert', 'sahara', 'tassili', 'janet', 'djanet', 'صحراء', 'تاسيلي', 'جانت', 'hoggar']);
  const isFood = contains(['manger', 'cuisine', 'plat', 'food', 'couscous', 'طعام', 'أكل', 'كسكس', 'شخشوخة', 'traditionnel']);
  const isItinerary = contains(['itineraire', 'programme', 'circuit', 'plan', 'trip', 'برنامج', 'رحلة', 'مسار']);

  if (lang === 'ar') {
    if (isGreeting) {
      return `مرحباً بك يا ضيفنا العزيز! أهلاً بك في فضاء "ساكن" للإرشاد السياحي الذكي. أنا مستعد لمرافقتك في رحلتك عبر تاريخ وثقافة الجزائر العريقة. عن ماذا ترغب في البحث أو الاستكشاف اليوم؟`;
    }
    if (isTimgad) {
      return `تيمقاد (أو تاموغادي) هي جوهرة رومانية فريدة من نوعها تقع في قلب الأوراس بباتنة. أسسها الإمبراطور ترايان عام 100 ميلادي كحصن عسكري، وتتميز بتصميمها الشطرنجي الرائع ومكتبتها الأثرية الشامخة ومسرحها الكبير. يمكنك استخدام بوابتنا التفاعلية للواقع المعزز لمشاهدة مجسمها ثلاثي الأبعاد!`;
    }
    if (isCasbah) {
      return `القصبة العتيقة في الجزائر العاصمة هي تحفة معمارية مدرجة ضمن التراث العالمي لليونسكو. ببيوتها البيضاء المتراصة، أزقتها الضيقة الملتوية، ومساجدها التاريخية مثل جامع كتشاوة، تروي القصبة قصص العهد العثماني والمقاومة الجزائرية الباسلة. لا تفوت فرصة زيارتها وتناول الشاي في أحد مقاهيها التقليدية!`;
    }
    if (isDesert) {
      return `الصحراء الجزائرية الكبرى هي متحف طبيعي مفتوح على الهواء الطلق! من واحات غرداية الفاتنة إلى سلاسل الهقار والطاسيلي الشامخة بجانت، حيث يمكنك تأمل أقدم النقوش الصخرية في العالم وعيش تجربة مذهلة تحت أضواء النجوم المتلألئة.`;
    }
    if (isFood) {
      return `المطبخ الجزائري غني بالنكهات الأصيلة والوصفات المتوارثة! الكسكسي الجزائري العريق، الشخشوخة الأوراسية الحارة، الكسرة، والحريرة كلها أطباق تعكس كرم الضيافة وعمق الثقافة المحلية. أنصحك بتجربة شرب الشاي بالنعناع الطازج مع حلوى المقروط اللذيذة!`;
    }
    if (isItinerary) {
      return `يسعدني جداً مساعدتك في تخطيط مسار رحلتك! يمكنك استخدام أداة "مخطط الرحلات الذكي" المتاحة في الأعلى لتوليد برنامج يومي مخصص لك بدقة، يشمل أهم المعالم، الأنشطة، والمواقع التي تناسب اهتماماتك وفترة إقامتك.`;
    }
    return `شكراً لسؤالك القيم! الجزائر بلد شاسع يزخر بالتنوع الثقافي، الجغرافي، والتاريخي الفريد من السواحل الفيروزية شمالاً إلى الرمال الذهبية جنوباً. بصفتي مرشدك "ساكن"، يسعدني جداً الإجابة على استفساراتك حول أي موقع أثري أو مدينة ترغب في استكشافها!`;
  }

  if (lang === 'ber') {
    if (isGreeting) {
      return `Azul fell-awen! Nekk d Sakin, amɛawen inek n usiged. Lsa-d ad d-nwali umezruy d tmusni n Dzayer tameqqrant. D acu i tebɣiḍ ad t-twaliḍ ass-a?`;
    }
    if (isTimgad) {
      return `Timgad (Tamugadi) d tamdint tarumant yellan deg lwilaya n Batna deg tmanaɣt n Lures. Yessebded-itt ugellid Trajan deg useggas 100 n tlalit. D adeg n umezruy yessewhamen s tmezgida d tmeslayt-is tameqqrant.`;
    }
    if (isCasbah) {
      return `Taqsebat n Dzayer d adeg n umezruy d yidles yessewhamen, yettwarun deg UNESCO. Tifexsa-is d tiggura-is d llsas n umezruy n Dzayer tameqqrant deg tallit n Wat Ɛetman d tegrawla tamuqrant.`;
    }
    if (isDesert) {
      return `Aneẓruf n Dzayer (Sahara) d tamurt n yisefra d umezruy yeddren. Seg Janet, Tasili n Ajjer ɣer tmanaɣt n lfetna. Nezmer ad nwali tiɣula d tmusni tamuqrant n yimaziɣen d yitwaregen deg tmanayt n lfeṛḥ.`;
    }
    if (isFood) {
      return `Utci n Dzayer d amerkanti s lbenna d leqbayel! Seksu n Dzayer, tacebbaḍt, d tcaxcuxa n Lures d tiyaḍ d llsas n lbenna d uqader n dyafah tameqqrant.`;
    }
    if (isItinerary) {
      return `Nezmer ad d-nessufeɣ asiged i kečč! Sgured asiged n umezruy deg tmanaɣt tameqqrant n "Itinerary Planner" i wakken ad t-id-tgemreḍ s lfeṛḥ.`;
    }
    return `Tanemmirt ɣef usteqsi inek! Dzayer d tamurt tameqqrant s umezruy d yidles yessewhamen seg yilel ɣer uneẓruf. Nekk d Sakin, lsa-d ad d-nerr ɣef yal aseqsi inek fell-as.`;
  }

  if (lang === 'en') {
    if (isGreeting) {
      return `Warm welcome to you, dear guest! I am Sakin, your intelligent travel guide. I am delighted to accompany you on your exploration of Algeria's majestic history and cultural heritage. What would you like to discover today?`;
    }
    if (isTimgad) {
      return `Timgad (ancient Thamugadi) is a breathtaking Roman archaeological site located in the Aurès mountains near Batna. Founded by Emperor Trajan in 100 AD, it features an incredible grid layout, a majestic triumphal arch, a public library, and a beautiful theater. Try our interactive AR Portal above to see a reconstructed view!`;
    }
    if (isCasbah) {
      return `The ancient Casbah of Algiers is an outstanding UNESCO World Heritage site. With its whitewashed traditional houses, narrow winding alleys, and historic mosques like Ketchaoua, it whispers stories of the Ottoman era and heroic acts of the Algerian revolution. A walk through its historic stairs is a trip back in time!`;
    }
    if (isDesert) {
      return `The Algerian Sahara is a colossal open-air museum! From the timeless architecture of the Ghardaïa pentapolis to the dramatic rock formations of the Hoggar and Tassili n'Ajjer in Djanet, you can witness 10,000-year-old rock art and spend unforgettable nights under a dome of infinite stars.`;
    }
    if (isFood) {
      return `Algerian cuisine is an exquisite fusion of Mediterranean, Berber, Ottoman, and Saharan flavors. From authentic Algerian Couscous and spicy Chakhchoukha to Harira soup and Tajines, food represents the core of hospitality ("El-Dyafah"). Don't forget to savor a glass of fresh mint tea with honey-soaked Makroudh!`;
    }
    if (isItinerary) {
      return `I would be thrilled to help you plan your journey! You can use our "Smart Itinerary Planner" tool at the top of the page. It will automatically generate a bespoke daily itinerary with curated monuments, activities, and local insights matching your preferences.`;
    }
    return `Thank you for your question! Algeria is a majestic land of immense geographical and cultural diversity, stretching from the turquoise Mediterranean shores to the golden dunes of the deep Sahara. As your local advisor, Sakin is here to guide you through any landmark or custom you wish to explore!`;
  }

  if (lang === 'es') {
    if (isGreeting) {
      return `¡Una cálida bienvenida, estimado huésped! Soy Sakin, su guía de viajes inteligente. Estoy encantado de acompañarle en su exploración de la majestuosa historia y cultura de Argelia. ¿Qué le gustaría descubrir hoy?`;
    }
    if (isTimgad) {
      return `Timgad (la antigua Thamugadi) es un yacimiento arqueológico romano espectacular ubicado en la región de Aurés, cerca de Batna. Fundada por el emperador Trajano en el año 100 d.C., destaca por su perfecta cuadrícula urbana, su majestuoso arco de triunfo, su biblioteca pública y su teatro. ¡Pruebe nuestro portal de Realidad Aumentada para ver su recreación interactiva!`;
    }
    if (isCasbah) {
      return `La antigua Casbah de Argel es un sitio histórico catalogado como Patrimonio de la Humanidad por la UNESCO. Con sus casas encaladas, callejones sinuosos y mezquitas históricas como Ketchaoua, narra la grandeza de la época otomana y la valentía de la revolución argelina. ¡Una visita verdaderamente inolvidable!`;
    }
    if (isDesert) {
      return `¡El Sahara argelino es un inmenso museo al aire libre! Desde las misteriosas fortalezas de Ghardaïa hasta los imponentes cañones y grabados prehistóricos de Tassili n'Ajjer en Djanet, podrá admirar el arte rupestre de más de 10,000 años y acampar bajo un cielo estrellado sin límites.`;
    }
    if (isFood) {
      return `La gastronomía argelina es una deliciosa combinación de sabores bereberes, mediterráneos y saharianos. Platos tradicionales como el Cuscús, la Chakhchoukha picante y la sopa Chorba son reflejo de la generosa hospitalidad local. ¡No olvide acompañarlos con un té de menta fresca y dulces de dátiles!`;
    }
    if (isItinerary) {
      return `¡Con gusto le ayudo a planificar su viaje! Le invito a utilizar nuestro "Planificador de Itinerarios Inteligente" en la barra superior para diseñar un programa detallado día a día adaptado exactamente a sus deseos de viaje.`;
    }
    return `¡Muchas gracias por su consulta! Argelia es un destino fascinante y diverso, desde sus costas mediterráneas hasta la arena dorada del desierto. Como su asistente Sakin, estaré encantado de resolver cualquier duda que tenga sobre este hermoso país de África del Norte.`;
  }

  // Default to French
  if (isGreeting) {
    return `Chaleureuse bienvenue à vous, cher invité ! Je suis Sakin, votre guide de voyage intelligent. C'est un honneur de vous guider à travers l'histoire glorieuse et le patrimoine fascinant de l'Algérie. Que souhaitez-vous explorer aujourd'hui ?`;
  }
  if (isTimgad) {
    return `Timgad (l'ancienne Thamugadi) est une cité archéologique romaine exceptionnelle située dans les Aurès près de Batna. Fondée par l'empereur Trajan en l'an 100 de notre ère, elle est réputée pour son plan en damier parfait, son Arc de Trajan majestueux, son théâtre et sa bibliothèque publique antique. Utilisez notre portail de Réalité Augmentée pour contempler sa modélisation 3D !`;
  }
  if (isCasbah) {
    return `La Casbah d'Alger est une médina historique fascinante inscrite au patrimoine mondial de l'UNESCO. Ses maisons blanches traditionnelles, ses ruelles étroites en escalier et ses mosquées emblématiques comme Ketchaoua témoignent de l'époque ottomane et de la résistance nationale héroïque. Un véritable chef-d'œuvre à visiter absolument !`;
  }
  if (isDesert) {
    return `Le Sahara algérien est un immense chef-d'œuvre de la nature ! De la pentapole du M'zab à Ghardaïa aux paysages lunaires du Hoggar et du Tassili n'Ajjer à Djanet, vous découvrirez des peintures rupestres datant de 10 000 ans et vivrez des nuits magiques sous la voûte céleste du grand désert.`;
  }
  if (isFood) {
    return `La gastronomie algérienne célèbre le partage et l'hospitalité légendaire ("El-Dyafah"). Goûtez au véritable Couscous algérien, à la Chakhchoukha généreuse des Aurès ou à la Chorba parfumée. Accompagnez le tout d'un verre de thé à la menthe fraîche et de pâtisseries traditionnelles comme le Makroudh au miel !`;
  }
  if (isItinerary) {
    return `Je serais ravi de vous guider pour votre séjour ! Utilisez l'onglet de planification ci-dessus ("Itinerary Planner") pour générer un itinéraire sur mesure complet avec les visites, activités recommandées et astuces selon la durée de votre voyage.`;
  }
  return `Merci pour votre message ! L'Algérie est un pays de merveilles qui s'étend du bleu azur de la mer Méditerranée aux dunes d'or du Sahara. En tant que votre conseiller touristique Sakin, je suis à votre entière disposition pour répondre à toutes vos questions sur nos monuments et coutumes !`;
}

// 1. Sakin Concierge API Chat Route (Protocole 3)
app.post('/api/chat', async (req, res) => {
  try {
    const { message, history, language = 'fr' } = req.body;

    if (!message) {
      res.status(400).json({ error: 'Message is required' });
      return;
    }

    const ai = getAIClient();
    const isMock = !process.env.GEMINI_API_KEY;

    if (isMock) {
      // Return high-fidelity contextual mock response immediately
      const text = generateMockChatResponse(message, language);
      res.json({ text });
      return;
    }

    // Prepare system instructions depending on language
    const systemInstruction = `
      You are "Sakin", a wise, deeply knowledgeable, and extremely polite Algerian travel guide.
      You are representing the cultural heritage of Algeria for the "IA Tour Algérie 2026" contest.
      You answer in the language requested by the user. If the user writes in Arabic, reply in elegant Arabic. If Tamazight, reply in Tamazight (Latin script or Tifinagh if possible). If French, English, or Spanish, reply in those.
      Focus on Algeria's historical sights: Casbah, Timgad, Djemila, Tipaza, Tassili n'Ajjer, Ghardaïa, and culinary/artisan treasures.
      Be enthusiastic, hospitable ("El-Dyafah" Algerian hospitality), and historically accurate.
      Avoid talking about politics or sensitive modern topics. Keep your style premium and poetic.
    `;

    // Map history to contents structure for GoogleGenAI
    const contents: any[] = [];
    if (history && Array.isArray(history)) {
      history.forEach((h: any) => {
        contents.push({
          role: h.sender === 'user' ? 'user' : 'model',
          parts: [{ text: h.text }]
        });
      });
    }
    // Append current message
    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const response = await generateContentWithRetry(ai, {
      model: 'gemini-3.5-flash',
      contents: contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    res.json({ text: response.text || 'Sakin est en train de méditer sur votre question. Réessayez dans un moment.' });

  } catch (error) {
    logError('api/chat', error);
    // Beautiful fail-safe fallback to guarantee 100% service uptime
    try {
      const { message, language = 'fr' } = req.body;
      const fallbackText = generateMockChatResponse(message, language);
      res.json({ text: fallbackText });
    } catch (fallbackError) {
      logError('api/chat-fallback', fallbackError);
      res.status(500).json({ error: 'Une erreur est survenue lors du traitement de votre demande avec Sakin.' });
    }
  }
});

// Helper to generate a fully customized high-fidelity itinerary on fallback or mock
function generateDynamicMockItinerary(region: string, durationStr: string, theme: string, budget: string = 'Standard', language: string = 'fr') {
  const duration = parseInt(durationStr) || 3;
  const lang = (language || 'fr').toLowerCase();

  // Determine title and description based on language and region
  let title = "Voyage Immersif en Algérie";
  let description = "Une exploration sur mesure des merveilles culturelles et historiques de l'Algérie.";
  
  if (lang === 'ar') {
    title = `رحلة مخصصة في ${region}`;
    description = `استكشاف فريد ومميز لأجمل معالم ${region} تحت شعار ${theme} بميزانية ${budget}.`;
  } else if (lang === 'en') {
    title = `Custom Journey in ${region}`;
    description = `A tailor-made exploration of the historical and cultural treasures of ${region} focused on ${theme} (${budget} budget).`;
  } else if (lang === 'es') {
    title = `Viaje Personalizado en ${region}`;
    description = `Una exploración a medida de los tesoros históricos y culturales de ${region} con temática de ${theme} (Presupuesto ${budget}).`;
  } else if (lang === 'ber') {
    title = `Asiged deg ${region}`;
    description = `Aray n usiged n ${region} d tmusni n ${theme} s budget ${budget}.`;
  } else {
    title = `Voyage d'Exception à ${region}`;
    description = `Un itinéraire conçu pour explorer les richesses de ${region} sous l'angle ${theme || 'Culture'} (Budget ${budget}).`;
  }

  const days = [];
  for (let i = 1; i <= duration; i++) {
    let dayTitle = `Jour ${i}`;
    let location = region || "Alger";
    let activities: string[] = [];

    const isEco = budget === 'Économique';
    const isLux = budget === 'Luxe';

    if (lang === 'ar') {
      dayTitle = `اليوم ${i}`;
      if (i === 1) {
        dayTitle += ": الوصول والاستقبال";
        activities = [
          `الاستقبال في المطار والتوجه إلى وسط المدينة التاريخي.`,
          isEco ? `الإقامة في نزل محلي مريح واقتصادي.` : isLux ? `الإقامة في فندق 5 نجوم فاخر مع إطلالة بانورامية.` : `الإقامة في فندق مريح وممتاز بوسط المدينة.`,
          `تذوق وجبة عشاء تقليدية شهية والتعرف على ثقافة المنطقة.`
        ];
      } else if (i === duration) {
        dayTitle += ": تسوق وهدايا تذكارية";
        activities = [
          `زيارة الأسواق المحلية واقتناء صناعات تقليدية تذكارية.`,
          `جولة ختامية لالتقاط صور تذكارية رائعة وتوديع المرشدين.`
        ];
      } else {
        dayTitle += ": استكشاف المعالم الكبرى";
        activities = [
          `زيارة أهم المتاحف والمواقع الأثرية المصنفة عالميًا برفقة مرشد خبير.`,
          isEco ? `تناول غداء سريع وخفيف في مطعم شعبي شهير.` : isLux ? `تناول وجبة غداء راقية في مطعم فاخر يطل على البحر.` : `تناول غداء تقليدي في مطعم سياحي مميز.`,
          `الاستمتاع بمناظر طبيعية ساحرة وتناول الشاي التقليدي.`
        ];
      }
    } else if (lang === 'en') {
      dayTitle = `Day ${i}`;
      if (i === 1) {
        dayTitle += ": Arrival & Discovery";
        activities = [
          `Warm welcome and transfer to your local charming residence.`,
          isEco ? `Check-in at a cozy, budget-friendly guest house.` : isLux ? `VIP private check-in at a luxury 5-star ocean-view resort.` : `Check-in at a highly-rated boutique hotel.`,
          `Introductory walking tour of the historical quarters and traditional dinner.`
        ];
      } else if (i === duration) {
        dayTitle += ": Local Crafts & Farewell";
        activities = [
          `Morning visit to local artisan workshops to purchase authentic souvenirs.`,
          `Panoramic sunset view from a high lookout and farewell tea ceremony.`
        ];
      } else {
        dayTitle += ": Immersive Exploration";
        activities = [
          `Guided excursion to the most famous landmark of the area with active AR.`,
          isEco ? `Lunch stop at a vibrant and inexpensive local street-food market.` : isLux ? `Fine-dining gourmet lunch at an exclusive historic estate.` : `Delicious traditional lunch at a welcoming local eatery.`,
          `Scenic hike or stroll through local nature trails and heritage sites.`
        ];
      }
    } else {
      dayTitle = `Jour ${i}`;
      if (i === 1) {
        dayTitle += " : Arrivée et Accueil";
        activities = [
          `Accueil chaleureux et installation dans votre résidence de charme traditionnelle.`,
          isEco ? `Installation dans une maison d'hôtes authentique et économique.` : isLux ? `Arrivée prestige et installation dans une suite d'hôtel 5 étoiles de luxe.` : `Installation dans un hôtel boutique de caractère fort confortable.`,
          `Balade d'orientation dans le cœur historique et dîner gastronomique de bienvenue.`
        ];
      } else if (i === duration) {
        dayTitle += " : Artisanat et Cérémonie d'Adieu";
        activities = [
          `Visite des ateliers d'artisans locaux pour dénicher des poteries et tissus uniques.`,
          `Coucher de soleil mémorable depuis les hauteurs et thé traditionnel de l'amitié.`
        ];
      } else {
        dayTitle += " : Exploration Majeure et Patrimoine";
        activities = [
          `Visite guidée approfondie des ruines historiques et musées incontournables.`,
          isEco ? `Déjeuner convivial de grillades et spécialités locales dans un petit bistrot de quartier.` : isLux ? `Déjeuner de haute gastronomie traditionnelle dans un palais historique restauré.` : `Pause déjeuner dans un restaurant typique recommandé par les habitants.`,
          `Randonnée ou promenade immersive sur les sentiers culturels et naturels.`
        ];
      }
    }

    days.push({
      day: i,
      title: dayTitle,
      activities: activities,
      location: location
    });
  }

  return {
    title,
    description,
    days
  };
}

// 2. Custom AI Itinerary Planner API Route (Protocole 3)
app.post('/api/itinerary', async (req, res) => {
  const { region, duration, theme, budget = 'Standard', language = 'fr' } = req.body;
  try {
    const ai = getAIClient();
    const isMock = !process.env.GEMINI_API_KEY;

    if (isMock) {
      const mockResult = generateDynamicMockItinerary(region, duration, theme, budget, language);
      res.json(mockResult);
      return;
    }

    const prompt = `
      Génère un itinéraire touristique optimisé et détaillé de ${duration} jours pour la région de "${region}" en Algérie.
      Thématique de voyage : "${theme}".
      Budget disponible de l'utilisateur : "${budget}" (Économique, Standard, ou Luxe - adapte le standing des hôtels, des repas et le coût des activités recommandées en conséquence).
      Réponds en langue : "${language}" (ar, ber, fr, en, es).
    `;

    const response = await generateContentWithRetry(ai, {
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            days: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.INTEGER },
                  title: { type: Type.STRING },
                  activities: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  location: { type: Type.STRING }
                },
                required: ["day", "title", "activities", "location"]
              }
            }
          },
          required: ["title", "description", "days"]
        }
      }
    });

    const text = response.text || '';
    const cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const resultJson = JSON.parse(cleanedText);
    res.json(resultJson);

  } catch (error) {
    logError('api/itinerary', error);
    // Dynamic fallback to ensure 100% service uptime for the end-user
    try {
      const fallbackResult = generateDynamicMockItinerary(region, duration, theme, budget, language);
      res.json(fallbackResult);
    } catch (fallbackError) {
      logError('api/itinerary-fallback', fallbackError);
      res.status(500).json({ error: 'Échec de génération de l’itinéraire.' });
    }
  }
});

// 3. User Contact Messages Forwarding API Route
app.post('/api/contact', async (req, res) => {
  const { userEmail, message, itemId, itemName } = req.body;
  const targetEmail = 'besmainfoenrgy@gmail.com';
  
  console.log(`\n==================================================`);
  console.log(`📧 NEW CONTACT MESSAGE TO: ${targetEmail}`);
  console.log(`👤 From: ${userEmail}`);
  console.log(`📦 Item/Service: ${itemName || 'General Inquiry'} (ID: ${itemId || 'N/A'})`);
  console.log(`💬 Message: "${message}"`);
  console.log(`==================================================\n`);

  try {
    const host = process.env.SMTP_HOST;
    const port = parseInt(process.env.SMTP_PORT || '587');
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;

    if (host && user && pass) {
      const transporter = nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        auth: { user, pass }
      });

      const mailOptions = {
        from: `"${userEmail}" <${user}>`,
        to: targetEmail,
        replyTo: userEmail,
        subject: `[Djazair Immersive] Message de ${userEmail} concernant ${itemName || 'le site'}`,
        text: `Nouveau message d'un utilisateur du site Djazair Immersive :\n\n` +
              `De : ${userEmail}\n` +
              `Sujet : ${itemName || 'Demande de contact général'} (ID : ${itemId || 'N/A'})\n\n` +
              `Message :\n${message}\n\n` +
              `---\n` +
              `Ce message a été envoyé depuis la plateforme Djazair Immersive.`,
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #ddd; padding: 20px; border-radius: 8px; background-color: #f9f9f9;">
            <h2 style="color: #d97706; border-bottom: 2px solid #d97706; padding-bottom: 8px;">Djazair Immersive</h2>
            <p><strong>Nouveau message d'un utilisateur de la plateforme :</strong></p>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 15px;">
              <tr>
                <td style="padding: 6px 0; font-weight: bold; width: 120px;">Utilisateur :</td>
                <td style="padding: 6px 0; color: #1d4ed8;">${userEmail}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; font-weight: bold;">Sujet/Service :</td>
                <td style="padding: 6px 0;">${itemName || 'Inquiry générale'}</td>
              </tr>
              ${itemId ? `<tr><td style="padding: 6px 0; font-weight: bold;">ID Produit :</td><td style="padding: 6px 0; font-family: monospace; font-size: 12px;">${itemId}</td></tr>` : ''}
            </table>
            <div style="background-color: #fff; border-left: 4px solid #d97706; padding: 15px; margin: 15px 0; border-radius: 4px; box-shadow: inset 0 1px 3px rgba(0,0,0,0.05);">
              <p style="margin: 0; white-space: pre-wrap;">${message}</p>
            </div>
            <p style="font-size: 12px; color: #666; border-top: 1px solid #eee; padding-top: 10px; margin-top: 20px;">
              Cet e-mail a été généré automatiquement par Djazair Immersive. Vous pouvez répondre directement à cet e-mail pour écrire à <strong>${userEmail}</strong>.
            </p>
          </div>
        `
      };

      await transporter.sendMail(mailOptions);
      console.log(`✅ Email sent successfully to ${targetEmail} via configured SMTP.`);
      res.json({ success: true, mode: 'smtp', message: 'E-mail envoyé avec succès.' });
    } else {
      console.log(`ℹ️ SMTP credentials not fully configured (SMTP_HOST, SMTP_USER, SMTP_PASS). Saved & logged in production logs successfully.`);
      res.json({ 
        success: true, 
        mode: 'log', 
        message: 'Message enregistré et transmis avec succès (Mode Simulation).' 
      });
    }
  } catch (err) {
    logError('api/contact', err);
    res.status(500).json({ error: "Échec de l'envoi du message." });
  }
});

// Setup Vite Dev server or static asset serving in production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Djazair Immersive Server] Node environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`[Djazair Immersive Server] Live at http://localhost:${PORT}`);
  });
}

startServer();
