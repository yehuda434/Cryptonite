import React from 'react';
// ייבוא התמונה    
import studentImg from '../assets/student_yehuda.JPG';

const About: React.FC = () => {
  return (
    <div className="page-container about-page fade-in">
      <div className="section-title-wrapper">
        <h2 className="section-title">אודות הפרויקט והמפתח</h2>
        <p className="section-desc">
          פרטים על פרויקט הגמר בקורס Full Stack Web Developer ופרטי המפתח
        </p>
      </div>

      <div className="about-content">
        
        {/* Project Description Card  */}
        <div className="about-card project-info-card glass-panel">
          <h3>על האפליקציה (Cryptonite)</h3>
          <p>
            מערכת <strong>Cryptonite</strong> פותחה כפרויקט גמר המדגים יכולות מתקדמות בפיתוח Front-End מבוסס React בשילוב ניהול מצב גלובלי יעיל.
            האפליקציה מאפשרת למשתמשים לחקור את 100 המטבעות המובילים בשוק, לעקוב אחר תנודות שערים בזמן אמת בגרף אינטראקטיבי,
            ולקבל החלטות השקעה מושכלות בעזרת שילוב מנוע בינה מלאכותית (ChatGPT).
          </p>
          
          <h4> טכנולוגיות מפתח בפרויקט:</h4>
          <ul className="tech-list">
            <li><strong>React 19 & TypeScript:</strong> פיתוח רכיבים עם טיפוסים קפדניים וחסיני שגיאות.</li>
            <li><strong>Redux Toolkit:</strong> ניהול State גלובלי, שמירה ושחזור בחירות משתמש ב-LocalStorage וניהול מנגנון מפתח API.</li>
            <li><strong>מנגנון Caching חכם:</strong> מניעת עומס ופניות כפולות לשרת ה-CoinGecko על ידי שמירת נתוני More Info במטמון מקומי למשך 2 דקות.</li>
            <li><strong>גרף SVG מותאם אישית:</strong> ציור נתונים בזמן אמת בגרף וקטורי מהיר ורספונסיבי, הכולל אפקט זוהר, קווי רשת ו-Tooltip מבוסס ריחוף.</li>
            <li><strong>שילוב OpenAI API:</strong> שימוש ב-ChatGPT לקבלת המלצות קנייה/מכירה מבוססות נתונים פיננסיים, כולל מנוע סימולציה מקומי.</li>
            <li><strong>Responsive Design:</strong> התאמה מושלמת למחשב נייח, טאבלט ומכשירים ניידים (Mobile First).</li>
          </ul>
        </div>

        {/* Developer Card -*/}
        <div className="about-card developer-profile-card glass-panel">
          <div className="avatar-wrapper">
            <img 
              src={studentImg} 
              alt="תמונת מפתח" 
              className="developer-avatar" 
              onError={(e) => {
                // מנגנון גיבוי במידה והתמונה לא נטענת
                (e.target as HTMLImageElement).src = 'https://api.dicebear.com/7.x/bottts/svg?seed=cryptonite-dev';
              }}
            />
          </div>
          
          <div className="developer-details">
            <h3> פרטי המפתח</h3>
            <div className="details-grid">
              <div className="details-label">שם המפתח:</div>
              <div className="details-val">יהודה חכמוב</div>
              
              <div className="details-label">טייטל מקצועי:</div>
              <div className="details-val">Product Manager | Data Analytics & Intelligence | Full-Stack & Gen-AI</div>
              
              <div className="details-label">מוסד לימודים:</div>
              <div className="details-val">ג'ון ברייס</div>
              
              <div className="details-label">קורס:</div>
              <div className="details-val"> Full Stack & Gen-AI Developer</div>
              
              <div className="details-label">דואר אלקטרוני:</div>
              <div className="details-val"><a href="mailto:yehuda434@gmail.com">yehuda434@gmail.com</a></div>
            </div>
            
            {/* התיאור האישי  */}
            <div className="developer-bio" dir="ltr" style={{ marginTop: '1.5rem', textAlign: 'left' }}>
              <h4 style={{ borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '5px', marginBottom: '10px' }}>
                Professional Summary
              </h4>
              <p style={{ fontSize: '0.9rem', marginBottom: '15px' }}>
                As a Product Manager with a background in the Israeli Air Force, I specialize in delivering mission-critical software products. I combine operational intelligence with technical execution to drive high-impact results in fast-paced, high-pressure environments.
              </p>

              <h4 style={{ borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '5px', marginBottom: '10px' }}>
                Core Expertise
              </h4>
              <ul style={{ fontSize: '0.9rem', marginBottom: '15px', paddingLeft: '20px' }}>
                <li><strong>Product Strategy & Delivery:</strong> Proven track record in leading end-to-end product lifecycles, from strategy definition to deployment.</li>
                <li><strong>Bridging Operational & Technical Gaps:</strong> Expert at translating complex field requirements into actionable technical specifications for R&D teams.</li>
                <li><strong>Methodologies & Management:</strong> Experienced in Agile methodologies and matrix management of cross-functional teams (Inbound & Outbound).</li>
                <li><strong>Technical Proficiency:</strong> Strong background in Data Analytics, React, TypeScript, and Gen-AI, enabling seamless collaboration with development teams.</li>
              </ul>

              <h4 style={{ borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '5px', marginBottom: '10px' }}>
                Values & Mindset
              </h4>
              <p style={{ fontSize: '0.9rem' }}>
                My professional approach is rooted in a user-centric mindset, combined with analytical rigor. I am committed to transparency, proactivity, and end-to-end ownership. I believe in fostering open communication across all levels and maintaining a relentless drive to execute and deliver quality solutions.
              </p>
            </div>
            
<div className="developer-socials" style={{ marginTop: '20px' }}>
  <a 
    href="https://github.com/yehuda434" 
    target="_blank" 
    rel="noopener noreferrer" 
    className="social-badge"
  >
    GitHub
  </a>
  
  <a 
    href="https://www.linkedin.com/in/yehuda-chachamov-20b952260" 
    target="_blank" 
    rel="noopener noreferrer" 
    className="social-badge"
  >
    LinkedIn
  </a>
</div>          </div>
        </div>

      </div>
    </div>
  );
};

export default About;