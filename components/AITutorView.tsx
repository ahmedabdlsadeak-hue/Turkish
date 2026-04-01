import React, { useState, useRef, useEffect } from 'react';

interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

const SUGGESTED_QUESTIONS = [
  'كيف أقول "مرحباً" بالتركية؟',
  'ما هو التوافق الصوتي؟',
  'كيف أتصرف الأفعال في الزمن الحاضر؟',
  'علمني جمل للتسوق',
  'ما الفرق بين I و İ؟',
  'كيف أقدم نفسي بالتركية؟',
];

const AITutorView: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        'مرحباً! 👋 أنا معلمك الذكي لتعلم اللغة التركية. يمكنك سؤالي عن أي شيء يتعلق باللغة التركية — القواعد، المفردات، النطق، أو حتى الثقافة التركية. كيف يمكنني مساعدتك اليوم؟',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText || isLoading) return;

    const userMessage: Message = { role: 'user', content: messageText };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate AI response since we don't have the Gemini API key
    setTimeout(() => {
      const responses: Record<string, string> = {
        'كيف أقول "مرحباً" بالتركية؟':
          'هناك عدة طرق لقول "مرحباً" بالتركية:\n\n🔹 **Merhaba** (مير-ها-با) — مرحباً (رسمية)\n🔹 **Selam** (سي-لام) — سلام (عامية)\n🔹 **Günaydın** (غون-آي-دين) — صباح الخير\n🔹 **İyi akşamlar** (إيي آك-شام-لار) — مساء الخير\n🔹 **İyi geceler** (إيي غي-جي-لير) — تصبح على خير\n\nالأكثر استخداماً في الحياة اليومية هي **Merhaba** للمواقف الرسمية و **Selam** بين الأصدقاء.',
        'ما هو التوافق الصوتي؟':
          'التوافق الصوتي (Ünlü Uyumu) هو أهم قاعدة صوتية في التركية:\n\n📌 **التوافق الكبير**: إذا كان آخر حرف متحرك في الكلمة:\n- خلفي (a, ı, o, u) ← اللاحقة تأخذ حرف خلفي\n- أمامي (e, i, ö, ü) ← اللاحقة تأخذ حرف أمامي\n\n**مثال:**\n- **ev** (بيت) + لاحقة الجمع = **evler** ✅ (وليس evlar)\n- **araba** (سيارة) + لاحقة الجمع = **arabalar** ✅ (وليس arabeler)\n\nهذه القاعدة تجعل الكلمات التركية تتدفق بسلاسة! 🎵',
        'كيف أتصرف الأفعال في الزمن الحاضر؟':
          'الزمن الحاضر المستمر في التركية (Şimdiki Zaman) سهل جداً:\n\n**القاعدة:** جذر الفعل + **-(I)yor** + لاحقة الضمير\n\n| الضمير | gelmek (يأتي) |\n|--------|---------------|\n| Ben | gel**iyorum** |\n| Sen | gel**iyorsun** |\n| O | gel**iyor** |\n| Biz | gel**iyoruz** |\n| Siz | gel**iyorsunuz** |\n| Onlar | gel**iyorlar** |\n\n**أمثلة:**\n🔹 *Ben Türkçe öğreniyorum* — أنا أتعلم التركية\n🔹 *O şimdi uyuyor* — هو ينام الآن',
        'علمني جمل للتسوق':
          'إليك أهم جمل التسوق بالتركية:\n\n🛒 **Bu ne kadar?** (بو ني كادار) — بكم هذا؟\n🛒 **Çok pahalı** (تشوك باهالي) — غالي جداً\n🛒 **İndirim var mı?** (إينديريم فار مي) — هل يوجد خصم؟\n🛒 **Bunu istiyorum** (بونو إيستي-يوروم) — أريد هذا\n🛒 **Kredi kartı geçerli mi?** (كريدي كارتي غيتشيرلي مي) — هل البطاقة مقبولة؟\n🛒 **Teşekkürler** (تشك-كور-لير) — شكراً\n🛒 **Fiyat listesi var mı?** (فيات ليستيسي فار مي) — هل يوجد قائمة أسعار؟\n\nنصيحة: الأتراك يحبون المساومة في البازارات! 😄',
        'ما الفرق بين I و İ؟':
          'سؤال ممتاز! هذا من أكثر الأشياء التي تحير المتعلمين:\n\n🔹 **I / ı** (بدون نقطة) — صوت مكتوم، مثل "إ" المكتومة\n   - مثال: **ırmak** (إيرماك) = نهر\n   - مثال: **sıcak** (صيجاك) = حار\n\n🔹 **İ / i** (بنقطة) — صوت واضح، مثل "إي" الممدودة\n   - مثال: **İstanbul** (إيسطنبول)\n   - مثال: **iyi** (إيي) = جيد\n\n⚠️ **مهم:** في التركية، حتى الحرف الكبير I يبقى بدون نقطة، والحرف الكبير İ يبقى بنقطة. هذا فريد في التركية!',
        'كيف أقدم نفسي بالتركية؟':
          'تقديم النفس بالتركية سهل! إليك النموذج:\n\n👤 **Merhaba, benim adım [اسمك]**\n   مرحباً، اسمي [اسمك]\n\n🌍 **[بلدك] -dan/den geliyorum**\n   أنا من [بلدك]\n\n📅 **[العمر] yaşındayım**\n   عمري [العمر] سنة\n\n💼 **[المهنة] -yım/yim**\n   أنا [المهنة]\n\n**مثال كامل:**\n*Merhaba, benim adım Ahmed. Mısır\'dan geliyorum. 25 yaşındayım. Öğrenciyim. Türkçe öğreniyorum.*\n\nمرحباً، اسمي أحمد. أنا من مصر. عمري 25 سنة. أنا طالب. أتعلم التركية. 🇹🇷',
      };

      const defaultResponse =
        'سؤال رائع! 🌟\n\nفي اللغة التركية، هناك الكثير لنتعلمه. دعني أساعدك:\n\n- جرب سؤالي عن **الأبجدية** أو **القواعد** أو **المفردات**\n- يمكنني تعليمك **جمل يومية** مفيدة\n- اسألني عن **الثقافة التركية** أيضاً!\n\nما الموضوع الذي تريد التعمق فيه؟';

      const response = responses[messageText] || defaultResponse;

      setMessages((prev) => [...prev, { role: 'assistant', content: response }]);
      setIsLoading(false);
    }, 1200);
  };

  const formatMessage = (content: string) => {
    // Simple markdown-like formatting
    let formatted = content
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/\n/g, '<br/>');
    return formatted;
  };

  return (
    <div className="animate-fadeIn flex flex-col h-full" style={{ minHeight: 'calc(100vh - 200px)' }}>
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <i className="fa-solid fa-robot text-purple-600"></i>
          المعلم الذكي
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          اسأل أي سؤال عن اللغة التركية واحصل على إجابة فورية
        </p>
      </div>

      {/* Chat area */}
      <div className="flex-1 bg-white rounded-2xl border border-gray-200 shadow-sm flex flex-col overflow-hidden">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 scrollbar-hide">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex gap-3 animate-fadeIn ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0 ${
                  msg.role === 'user'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-purple-100 text-purple-600'
                }`}
              >
                <i className={`fa-solid ${msg.role === 'user' ? 'fa-user' : 'fa-robot'}`}></i>
              </div>
              <div
                className={`max-w-xl rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-indigo-600 text-white rounded-br-md'
                    : 'bg-gray-50 text-gray-700 border border-gray-100 rounded-bl-md'
                }`}
                dangerouslySetInnerHTML={{ __html: formatMessage(msg.content) }}
              />
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-sm">
                <i className="fa-solid fa-robot"></i>
              </div>
              <div className="bg-gray-50 rounded-2xl rounded-bl-md px-4 py-3 border border-gray-100">
                <div className="flex gap-1 items-end h-5">
                  <div className="w-1.5 bg-gray-300 rounded-full animate-grow" style={{ animationDelay: '0s' }}></div>
                  <div className="w-1.5 bg-gray-300 rounded-full animate-grow" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-1.5 bg-gray-300 rounded-full animate-grow" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested questions */}
        {messages.length <= 1 && (
          <div className="px-4 pb-2">
            <div className="flex flex-wrap gap-2">
              {SUGGESTED_QUESTIONS.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(q)}
                  className="bg-purple-50 text-purple-700 text-xs px-3 py-1.5 rounded-full border border-purple-200 hover:bg-purple-100 transition"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="border-t border-gray-100 p-3">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="اكتب سؤالك هنا..."
              className="flex-1 bg-gray-50 rounded-xl px-4 py-3 outline-none text-sm border border-gray-200 focus:border-purple-400 transition"
              disabled={isLoading}
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim() || isLoading}
              className="w-11 h-11 bg-purple-600 text-white rounded-xl flex items-center justify-center hover:bg-purple-700 transition disabled:opacity-40 disabled:cursor-not-allowed active:scale-95"
            >
              <i className="fa-solid fa-paper-plane text-sm"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AITutorView;
