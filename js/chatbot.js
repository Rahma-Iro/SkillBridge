// SkillBridge Chatbot — Gemini-powered
const GEMINI_API_KEY = 'AIzaSyDy7Z8XXXXX-REPLACE-WITH-YOUR-KEY'; // Replace with real key

const SYSTEM_PROMPT = `You are SkillBot, the friendly AI assistant for SkillBridge — a vocational learning platform for Northern Nigeria. You help learners discover courses, understand vocational skills, and plan their career paths. 

SkillBridge offers these courses:
1. Carpentry Basics — 4 weeks, taught by Malam Abubakar
2. Tailoring & Sewing — 6 weeks, taught by Hajiya Zainab
3. Plumbing & Electrical — 5 weeks, taught by Engineer Hassan
4. Mobile Phone Repair — 4 weeks, taught by Mallam Sule
5. Climate-Smart Agriculture — 8 weeks, taught by Farmer Isa
6. Digital Skills for Business — 3 weeks, taught by Amina Tech

All courses are FREE and include certificates. Keep responses concise, encouraging, and practical. If asked in Hausa, respond in Hausa when possible. Support learners in achieving economic independence.`;

class SkillBotChat {
  constructor() {
    this.HISTORY_KEY = 'sb_chat_history';
    this.history = this.loadHistory();
    this.isTyping = false;
  }

  loadHistory() {
    try { return JSON.parse(localStorage.getItem(this.HISTORY_KEY)) || []; }
    catch { return []; }
  }

  saveHistory() {
    try { localStorage.setItem(this.HISTORY_KEY, JSON.stringify(this.history.slice(-50))); }
    catch {}
  }

  clearHistory() {
    this.history = [];
    localStorage.removeItem(this.HISTORY_KEY);
  }

  exportHistory() {
    const text = this.history.map(m => `[${m.role === 'user' ? 'You' : 'SkillBot'}]: ${m.content}`).join('\n\n');
    const blob = new Blob([text], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'skillbridge-chat-' + new Date().toLocaleDateString() + '.txt';
    a.click();
  }

  async send(userMessage) {
    if (!userMessage.trim() || this.isTyping) return null;
    this.isTyping = true;

    this.history.push({ role: 'user', content: userMessage });
    this.saveHistory();

    // Build Gemini request
    const contents = [
      { role: 'user', parts: [{ text: SYSTEM_PROMPT + '\n\nNow respond to the user.' }] },
      { role: 'model', parts: [{ text: 'Understood! I am SkillBot, ready to help learners on SkillBridge.' }] },
      ...this.history.map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }]
      }))
    ];

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents, generationConfig: { temperature: 0.7, maxOutputTokens: 512 } })
        }
      );

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error?.message || 'API error');
      }

      const data = await response.json();
      const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || "I'm sorry, I couldn't generate a response. Please try again.";
      this.history.push({ role: 'assistant', content: reply });
      this.saveHistory();
      this.isTyping = false;
      return reply;
    } catch (err) {
      this.isTyping = false;
      const fallback = this._fallbackResponse(userMessage);
      this.history.push({ role: 'assistant', content: fallback });
      this.saveHistory();
      return fallback;
    }
  }

  _fallbackResponse(msg) {
    const m = msg.toLowerCase();
    if (m.includes('course') || m.includes('learn')) return "SkillBridge offers 6 free vocational courses: Carpentry, Tailoring & Sewing, Plumbing & Electrical, Mobile Phone Repair, Climate-Smart Agriculture, and Digital Skills for Business. All are free and include certificates!";
    if (m.includes('mentor') || m.includes('teacher')) return "Our expert mentors include Malam Abubakar (Carpentry), Hajiya Zainab (Tailoring), Engineer Hassan (Plumbing), Mallam Sule (Phone Repair), Farmer Isa (Agriculture), and Amina Tech (Digital Skills).";
    if (m.includes('enroll') || m.includes('register') || m.includes('sign up')) return "To enroll, click 'Register' in the top menu, create a free account, then click 'Enroll Now' on any course page. It's completely free!";
    if (m.includes('certificate')) return "Yes! All SkillBridge courses come with a free certificate upon completion. Certificates help you prove your skills to employers.";
    if (m.includes('hausa') || m.includes('hause')) return "Mun yi murna da ku! SkillBridge yana da darussan sana'a kyauta. Za ku iya canza yaren shafin zuwa Hausa ta amfani da zaɓin yare a shafin gida.";
    if (m.includes('free') || m.includes('cost') || m.includes('price') || m.includes('kuɗi')) return "All courses on SkillBridge are completely FREE! There are no hidden fees. You get quality vocational training and a certificate at no cost.";
    return "Welcome to SkillBridge! I'm SkillBot, your learning assistant. I can help you choose a course, learn about our mentors, or answer questions about vocational skills. What would you like to know?";
  }
}

const chatbot = new SkillBotChat();
