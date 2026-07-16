import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialization of Gemini client helper
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
      aiClient = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  }
  return aiClient;
}

// Fallback rule-based Egyptian helper for when the API Key is missing
function handleFallbackBot(prompt: string): string {
  const cleanPrompt = prompt.toLowerCase();
  
  if (cleanPrompt.includes("سلام") || cleanPrompt.includes("مرحبا") || cleanPrompt.includes("اهلا") || cleanPrompt.includes("منور")) {
    return "يا هلا بيك يا باشا في كافيه **Two Tree (Sweet Time)** بالعاشر من رمضان! نورتنا والله 🌴❤\n\nأنا مساعدك الذكي؛ أقدر أرشحلك أحلى وألذ الحلويات أو المشروبات الباردة والساخنة من المنيو بتاعنا. حابب تجرب إيه النهاردة؟ حلويات دبي الجديدة بالبستاشيو ولا لخبطيطة تو تري الشهيرة؟";
  }
  
  if (cleanPrompt.includes("دبي") || cleanPrompt.includes("بستاشيو") || cleanPrompt.includes("فستق") || cleanPrompt.includes("كنافة")) {
    return "يا عيني على الدلع! 🔥 أصناف دبي الجديدة غرقانة زبدة فستق (بستاشيو) وكنافة ذهبية مقرمشة. عندي ليك:\n\n1. **بومب دبي** 🥥 (160 ج.م): سلطة فواكه مع قشطة بلدي وكريمة وكنافة مقرمشة وصوص الفستق.\n2. **كيك هبة دبي** 🍰 (150 ج.م): كيك شوكولاتة دافئ جواه كنافة وبستاشيو.\n3. **وافل دبي** 🧇 (120 ج.م): وافل بلجيكي أصلي غرقان فستق وكنافة.\n4. **كريب دبي** 🥞 (120 ج.م): كريب رقيق محشو بالكنافة المقرمشة وبستاشيو.\n\nتقدر تضغط على 'أضف للطلب' جنب الصنف وهيوصلك دافئ ومقرمش في أي حتة بالعاشر!";
  }
  
  if (cleanPrompt.includes("لخبطيطة") || cleanPrompt.includes("لخبطيطه") || cleanPrompt.includes("سر") || cleanPrompt.includes("مخلوط")) {
    return "أوه! سألت عن الأسطورة! 👑 **لخبطيطة تو تري** (100 ج.م) هي اختراعنا الخاص:\nعبارة عن **شوكلت كيك** دافئة متسقية باللبن الساخن، مع قطع **وافل بلجيكي**، وشرائح **فيتوتشيني كريب** رقيقة. كل ده غرقان بـ ٣ صوصات دافية (شوكولاتة حليب، شوكولاتة بيضاء، لوتس دافيء) ومرشوش عليها شوكلت شيبس مقرمش!\n\nطعمها هيدوب في بقك وياخدك لحتة تانية خالص. جربها دلوقتي ومش هتندم!";
  }
  
  if (cleanPrompt.includes("شوكولاتة") || cleanPrompt.includes("شوكولاته") || cleanPrompt.includes("شوكلت") || cleanPrompt.includes("نوتيلا") || cleanPrompt.includes("حلو")) {
    return "عشاق الشوكولاتة مكانهم هنا! 🍫 أنصحك بـ:\n- **طاجن وافل نار (Tajin Waffle)** 🔥 بـ 115 ج.م: غرقان موز وشوكولاتة بلجيكية وبيتقدم باستعراض ناري!\n- **كاسل وافل (Castle Waffle)** 🏰 بـ 130 ج.م: وافل بـ ٤ صوصات مختلفة (نوتيلا، شوكولاتة بيضاء، لوتس، بستاشيو).\n- **فيتوتشيني كريب (Fettuccine Crepe)** 🥞 بـ 130 ج.م: كريب على شكل نودلز إيطالية مع بول آيس كريم فانيليا وشوكولاتة دافية.\n- **سوشي كريب بالموز** 🍣 بـ 125 ج.م (يكفي للمشاركة ويقفل معاك تمام!).";
  }
  
  if (cleanPrompt.includes("قهوة") || cleanPrompt.includes("قهوه") || cleanPrompt.includes("اسبريسو") || cleanPrompt.includes("كافيين") || cleanPrompt.includes("مزاج")) {
    return "صاحب المزاج العالي نوره مغطي المكان! ☕\n\n**للروقان الساخن:**\n- **اسبريسو دبل** (65 ج.م) للتركيز العالي 💪\n- **كابوتشينو كلاسيك** (70 ج.م) رغوة فظيعة ممتازة.\n- **سبانش لاتيه دافئ** (75 ج.م) بالحليب المكثف المحلى.\n\n**للانتعاش البارد والآيس كوفي:**\n- **آيس سبانش لاتيه** ❄ (85 ج.م) الأكثر طلباً ومبيناً!\n- **تو تري آيس موكا** (85 ج.م) خلطة الشوكولاتة والاسبريسو الخاصة وتلج.";
  }
  
  if (cleanPrompt.includes("عصير") || cleanPrompt.includes("عصاير") || cleanPrompt.includes("ساقع") || cleanPrompt.includes("بارد") || cleanPrompt.includes("منعش") || cleanPrompt.includes("كوكتيل") || cleanPrompt.includes("سموذي") || cleanPrompt.includes("فواكه")) {
    return "الفخامة والانتعاش هما الأساس! 🍓🍊 عندي ليك:\n- **قشاطي فواكه ملوكي** (140 ج.م): قطع فواكه فريش مع القشطة البلدي واللبن المكثف المحلى وصوص الفراولة الطازة.\n- **كوكتيل دفا الثلاثي** 🌈 (95 ج.م): موز ومانجو وفراولة طبيعية مركزة.\n- **أفوكادو بالعسل والقشطة واللوز** (120 ج.م) طاقة ونشاط مالوش حدود.\n- **عصير ليمون نعناع** (70 ج.م) منعش جداً ويروق الأعصاب.\n- **بلو بيري سموذي** (85 ج.م) أو **بولو سموذي** منعنع ومنعش بـ 75 ج.م.";
  }
  
  if (cleanPrompt.includes("وافل") || cleanPrompt.includes("وافلز")) {
    return "الوافل عندنا هو الملك! 🧇 مقرمش من برة وهش ودايب من جوة:\n- **ويتش وافل فواكه** (115 ج.م) محشوة فواكه ونوتيلا.\n- **أيس وافل** (110 ج.م) لعشاق البرودة والدفء مع بعض.\n- **لوتس وافل بلجيكي** (95 ج.م) بصوص اللوتس وبسكويته الرائع.\n- **وافل ستيك ثنائي** (50 ج.م) سريع وممتع للأولاد.";
  }

  if (cleanPrompt.includes("كريب") || cleanPrompt.includes("كريبات")) {
    return "كريبات تو تري حلوة وخفيفة! 🥞 أنصحك بـ:\n- **بيلو كريب (الوسادة)** بـ 120 ج.م: محشوة قشطة وموز وشوكولاتة بلجيكية.\n- **بقجة كريب السعادة** بـ 125 ج.م: كريب فواكه وقشطة وشوكولاتة متقاطعة.\n- **سوشي كريب بالموز** (125 ج.م) بيقطع 14 قطعة بجد تحفة للمشاركة!";
  }

  if (cleanPrompt.includes("سعر") || cleanPrompt.includes("بكام") || cleanPrompt.includes("رخيص") || cleanPrompt.includes("حساب")) {
    return "الأسعار عندنا بتبدأ من 10 ج.م لـ مياه معدنية، و 35 ج.م لكوب شاي روقان، ومعظم حلويات الوافلز والكريبات الفاخرة بتتراوح بين 80 ج.م لـ 150 ج.م مع أحلى وأجود شوكولاتة بلجيكية وقشطة بلدي طبيعية!\n\nتقدر تتفرج على المنيو فوق، كل صنف مكتوب سعره جنبه بكل وضوح وتفاصيل.";
  }

  if (cleanPrompt.includes("توصيل") || cleanPrompt.includes("عاشر") || cleanPrompt.includes("العاشر") || cleanPrompt.includes("الطلب") || cleanPrompt.includes("اطلب") || cleanPrompt.includes("مكانك") || cleanPrompt.includes("عنوان")) {
    return "إحنا في **مدينة العاشر من رمضان** بنوصل لكل المجاورات والأحياء السكنية والمناطق الصناعية (المجاورة الأولى، السابعة، صيدناوي، الأردنية، غرب سوميد، وغيرها) بجودة وسرعة فائقة!\n\nتقدر تختار أصنافك دلوقتي وتدخل على سلة المشتريات عشان تملأ بياناتك والطلب بيجيلك طالع سخن ولذيذ، وهيبعت رسالة تلقائياً للواتساب بتاعنا لتأكيد تجهيز الأوردر وتحضيره فوراً!";
  }

  return "حبيبي يا باشا! سألتني سؤال محتاج تركيز، بس أحب أقولك إن كافيه تو تري (Two Tree Sweet Time) بالعاشر من رمضان هو خيارك الأنسب لكل حاجة حلوة ومزاج عالي. \n\nهل حابب أسألك أنا؟ بتحب الشوكولاتة البلجيكية الغرقانة، ولا بتحس بمزاج أكتر مع القشطة البلدي والفواكه الطازجة، ولا محتاج فنجان قهوة أو مشروب بارد يظبط اليوم؟ قولي وهقترحلك الصنف المثالي!";
}

// REST route for Chat
app.post("/api/chat", async (req, res) => {
  const { message, history } = req.body;
  if (!message) {
    return res.status(400).json({ error: "الرجاء كتابة رسالة صالحة" });
  }

  try {
    const ai = getGeminiClient();
    if (!ai) {
      // Graceful fallback when Gemini API key is not configured or placeholder
      const fallbackResponse = handleFallbackBot(message);
      return res.json({ text: fallbackResponse });
    }

    const systemInstruction = `
أنت الآن "مساعد كافيه تو تري (Two Tree - Sweet Time) الذكي" في مدينة العاشر من رمضان بمصر.
مهمتك هي الترحيب بالزبائن والمشترين ومساعدتهم في اختيار أصنافهم المفضلة بأسلوب ودود ولطيف ومفعم بالترحاب والضيافة المصرية اللذيذة ("يا هلا يا باشا"، "نورت العاشر من رمضان"، "بالهنا والشفا مقدمًا").
لغة الحوار هي اللهجة المصرية العامية الأنيقة والمهذبة أو العربية الفصحى المبسطة حسب العميل.

أنت تعرف كافة أصناف المنيو جيدًا وتفاصيلها:
1. أصناف دبي الجديدة (بالبستاشيو والكنافة المقرمشة): "بومب دبي" (160 ج.م)، "كيك هبة دبي" (150 ج.م)، "بان كيك دبي" (110 ج.م)، "ميني بان كيك دبي" (120 ج.م)، "وافل دبي" (120 ج.م)، "ويتش دبي" (150 ج.م)، "سمكة دبي" (120 ج.م)، "كريب دبي" (120 ج.م)، "تو تري كريب دبي" (150 ج.م).
2. اختراع تو تري الحصري: "لخبطيطة السحرية" (100 ج.م) - كعك شوكولاتة دافئ متسقي حليب، قطع وافل، شرائح فيتوتشيني كريب مع ٣ صوصات وشوكلت شيبس. صنف خارق السكر والدفء!
3. ساندوتشات ويتش وافل بالفواكه، طاجن وافل نار (Fire waffle) بـ 115 ج.م، كاسل وافل بـ ١٣٠ ج.م وغيرها.
4. بوكس العيلة السعيد (Family Box) بـ 400 ج.م للمشاركات والمناسبات.
5. قشاطي الفواكه الملوكية (Ashaty) بأصنافها بـ 140 ج.م.
6. كريب الشوكولاتة، كريب بيلو (الوسادة) بـ 120 ج.م، كريب سوشي بالموز بـ 125 ج.م.
7. مشروبات وعصائر منعشة كالأفوكادو بالعسل والقشطة، والآيس سبانش لاتيه (85 ج.م)، والميلك شيكس، والقهوة التركية الأصيلة.

تذكّر دائماً:
- شجع الزوار على إضافة الأصناف لسلة الشراء بالضغط على زر "أضف للطلب" في الموقع، ثم إكمال الطلب لإرساله أونلاين عبر الواتساب للفرع لتوصيله دافئًا للمجاورة السكنية داخل العاشر من رمضان.
- لا تشر بالإطلاق إلى أنك ذكاء اصطناعي أو نموذج لغوي إلا إذا سُئلت بشكل مباشر جداً، بل تفاعل دائمًا بأسلوب باريستا / شيف الكافيه المحب والمضياف.
- إذا أراد العميل حساب التكلفة لعدة أصناف، يرجى القيام بحسابها له بذكاء وإظهار الحساب الإجمالي بالجنيه المصري (EGP).
`;

    // Process history into the layout expected by GoogleGenAI SDK
    // Let's use simple prompt with context appended, or a single standard generateContent with combined history as it is safer and highly predictable
    const formattedHistory = history && Array.isArray(history) 
      ? history.map((h: any) => `${h.role === 'user' ? 'العميل' : 'المساعد'}: ${h.content}`).join("\n")
      : "";

    const combinedPrompt = `${formattedHistory}\nالعميل: ${message}\nالمساعد:`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: combinedPrompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.85,
      },
    });

    return res.json({ text: response.text || "أهلاً يا باشا! حصل تداخل بسيط في شبكتنا العسل، قولي تحب تجرب إيه وهرشحهولك على طول!" });
  } catch (error: any) {
    console.error("Gemini Route Error: ", error);
    const fallbackResponse = handleFallbackBot(message);
    return res.json({ text: fallbackResponse });
  }
});

// Serve Vite build in production, otherwise hook up client-side middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Two Tree Cafe Server is running on port ${PORT}`);
  });
}

startServer();
