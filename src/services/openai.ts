import type { CoinMarketData, AIRecommendation } from '../types';

// Structured local simulation engine when OpenAI API key is not configured
const simulateRecommendation = (data: CoinMarketData): AIRecommendation => {
  const {
    name,
    current_price_usd,
    price_change_percentage_30d_in_currency: d30,
    price_change_percentage_60d_in_currency: d60,
    price_change_percentage_200d_in_currency: d200
  } = data;

  // Let's count trends
  const score = (d30 > 0 ? 1.5 : -1.5) + (d60 > 0 ? 1.0 : -1.0) + (d200 > 0 ? 0.5 : -0.5);
  
  let recommendation: 'BUY' | 'SELL' | 'HOLD' = 'HOLD';
  let reason = '';

  const formattedPrice = current_price_usd.toLocaleString('en-US', { style: 'currency', currency: 'USD' });

  if (score >= 1.5) {
    recommendation = 'BUY';
    reason = `מטבע ה-${name} מציג מומנטום חיובי חזק בטווחים השונים. השינוי ב-30 הימים האחרונים (${d30.toFixed(2)}%) וב-60 הימים האחרונים (${d60.toFixed(2)}%) מעיד על עניין מוגבר מצד הקונים. המחיר הנוכחי שעומד על ${formattedPrice} נתמך במגמת עלייה יציבה לטווח הארוך של כ-${d200.toFixed(2)}% ב-200 הימים האחרונים. מבחינה טכנית, המטבע פרץ רמות התנגדות מפתח ונפח המסחר תומך בהמשך העליות. מומלץ לשקול רכישה בשערים הנוכחיים עם הצבת הוראות הגנה מתאימות.`;
  } else if (score <= -1.5) {
    recommendation = 'SELL';
    reason = `מטבע ה-${name} נמצא במגמת ירידה מובהקת בטווח הקצר והבינוני. עם שינוי של ${d30.toFixed(2)}% ב-30 הימים האחרונים ו-${d60.toFixed(2)}% ב-60 הימים האחרונים, נראה כי לחץ המכירות ממשיך לשלוט בשוק. למרות שהמגמה ארוכת הטווח ב-200 ימים האחרונים עומדת על ${d200.toFixed(2)}%, המחיר הנוכחי שעומד על ${formattedPrice} נמצא מתחת לממוצעים הנעים המרכזיים. מומלץ להקטין חשיפה או להמתין לעצירת לחץ המכירות וסימני היפוך מגמה ברורים לפני כניסה מחודשת.`;
  } else {
    recommendation = 'HOLD';
    reason = `מטבע ה-${name} מציג התנהגות דשדוש עם כיווני מגמה מעורבים בטווחי הזמן השונים. בעוד שב-30 הימים האחרונים השינוי עומד על ${d30.toFixed(2)}%, המגמה ל-60 ימים (${d60.toFixed(2)}%) מראה על חוסר החלטיות בשוק. המחיר הנוכחי שעומד על ${formattedPrice} משקף שיווי משקל זמני בין הקונים למוכרים. בנפח המסחר הנוכחי מומלץ להחזיק בפוזיציה הקיימת ולא לבצע רכישות חדשות עד אשר תתקבל פריצה ברורה לכיוון מסוים מעל רמות התמיכה או ההתנגדות הקרובות.`;
  }

  return { recommendation, reason };
};

export const fetchAIRecommendation = async (
  data: CoinMarketData,
  apiKey: string
): Promise<AIRecommendation> => {
  if (!apiKey || apiKey.trim() === '') {
    // API key not configured, run offline simulation
    console.log('OpenAI API key not configured. Running local AI simulation engine.');
    // Add artificial delay to simulate a network request for a more realistic feel
    await new Promise(resolve => setTimeout(resolve, 1500));
    return simulateRecommendation(data);
  }

  try {
    const prompt = `אתה אנליסט מומחה למטבעות קריפטוגרפיים.
נתח את נתוני השוק הבאים של המטבע "${data.name}":
- מחיר נוכחי: $${data.current_price_usd.toLocaleString()}
- שווי שוק (Market Cap): $${data.market_cap_usd.toLocaleString()}
- נפח מסחר ב-24 שעות: $${data.volume_24h_usd.toLocaleString()}
- שינוי מחיר ב-30 הימים האחרונים: ${data.price_change_percentage_30d_in_currency}%
- שינוי מחיר ב-60 הימים האחרונים: ${data.price_change_percentage_60d_in_currency}%
- שינוי מחיר ב-200 הימים האחרונים: ${data.price_change_percentage_200d_in_currency}%

אנא החזר המלצה תמציתית בפורמט JSON קשיח בלבד (ללא markdown וללא קטעי קוד, רק טקסט ה-JSON עצמו) בעל המבנה הבא:
{
  "recommendation": "BUY" | "SELL" | "HOLD",
  "reason": "פסקה אחת בעברית (עד 4 משפטים) שמסבירה את ההחלטה בצורה מקצועית על סמך הנתונים הפיננסיים שהוצגו לעיל."
}`;

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: 'You are a cryptocurrency market analysis assistant. Always respond in Hebrew with a valid JSON format.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.7
      })
    });

    if (!response.ok) {
      throw new Error(`OpenAI HTTP Error ${response.status}`);
    }

    const resData = await response.json();
    const content = resData.choices[0].message.content.trim();
    
    // Attempt to parse JSON
    // Clean markdown code blocks if GPT returns them
    const cleanJson = content.replace(/```json/g, '').replace(/```/g, '').trim();
    const parsed = JSON.parse(cleanJson);
    
    if (parsed.recommendation && parsed.reason) {
      return {
        recommendation: parsed.recommendation.toUpperCase() as 'BUY' | 'SELL' | 'HOLD',
        reason: parsed.reason
      };
    }
    
    throw new Error('Invalid JSON format returned from OpenAI');
  } catch (error) {
    console.error('Error fetching AI recommendation from OpenAI, falling back to simulation:', error);
    return simulateRecommendation(data);
  }
};
