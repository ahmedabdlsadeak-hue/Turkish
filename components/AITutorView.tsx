import React, { useState } from 'react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const AITutorView: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Merhaba! 👋 أنا معلمك الذكي للغة التركية. يمكنك أن تسألني أي سؤال عن التركية، أو أن تتحدث معي بالتركية وسأساعدك في التصحيح والتعلم. كيف يمكنني مساعدتك اليوم؟',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    const userMessage: Message = { role: 'user', content: trimmed };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
      if (!apiKey) {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content: '⚠️ لم يتم تعيين مفتاح API. يرجى إضافة GEMINI_API_KEY في ملف .env.local لتفعيل المعلم الذكي.',
          },
        ]);
        setIsLoading(false);
        return;
      }

      const { GoogleGenAI } = await import('@google/genai');
      const ai = new GoogleGenAI({ apiKey });

      const chatHistory = messages.map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }],
      }));

      const response = await ai.models.generateContent({
        model: 'gemini-2.0-flash',
        contents: [
          ...chatHistory,
          { role: 'user', parts: [{ text: trimmed }] },
        ],
        config: {
          systemInstruction: 'أنت معلم لغة تركية ودود ومتخصص. تساعد الناطقين بالعربية على تعلم التركية. أجب دائماً بالعربية مع تضمين الكلمات التركية ذات الصلة. قدم شرحاً مبسطاً وأمثلة عملية. إذا كتب المستخدم بالتركية، صحح أخطاءه بلطف واشرح القاعدة.',
        },
      });

      const text = response.text || 'عذراً، لم أتمكن من الرد. حاول مرة أخرى.';
      setMessages((prev) => [...prev, { role: 'assistant', content: text }]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: '⚠️ حدث خطأ في الاتصال. تأكد من صحة مفتاح API وحاول مرة أخرى.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="animate-fadeIn flex flex-col h-[calc(100vh-12rem)]">
      <div className="mb-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          <i className="fas fa-robot text-purple-600 ml-2"></i>
          المعلم الذكي
        </h1>
        <p className="text-gray-500">تحدث مع مساعدك الذكي وتعلم التركية بطريقة تفاعلية</p>
      </div>

      <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'} animate-slideUp`}
            >
              <div
                className={`max-w-[80%] rounded-2xl p-4 ${
                  msg.role === 'user'
                    ? 'bg-indigo-600 text-white rounded-br-sm'
                    : 'bg-gray-100 text-gray-800 rounded-bl-sm'
                }`}
              >
                {msg.role === 'assistant' && (
                  <div className="flex items-center gap-2 mb-2">
                    <i className="fas fa-robot text-purple-600 text-sm"></i>
                    <span className="text-xs font-bold text-purple-600">المعلم الذكي</span>
                  </div>
                )}
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-end">
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm p-4">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-grow"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-grow" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-grow" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="اكتب رسالتك هنا... (بالعربية أو التركية)"
              className="flex-1 bg-gray-50 rounded-xl px-4 py-3 text-sm outline-none border border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all"
              disabled={isLoading}
            />
            <button
              onClick={sendMessage}
              disabled={isLoading || !input.trim()}
              className="w-12 h-12 bg-indigo-600 text-white rounded-xl flex items-center justify-center hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <i className="fas fa-paper-plane"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AITutorView;
