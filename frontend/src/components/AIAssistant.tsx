import React, { useState } from 'react';
import { Bot, Send, Sparkles, X, ArrowUpLeft } from 'lucide-react';

interface ChatMessage {
  id: number;
  role: 'user' | 'assistant';
  text: string;
  actionTab?: string;
  actionLabel?: string;
}

const QUICK_PROMPTS = [
  'اشرح فكرة المشروع للجنة',
  'أفضل الخصومات الطبية بالبحيرة',
  'إزاي أطلع بطاقة QR للأسرة؟',
  'دورة اعتماد الموردين',
  'الوحدات التسع بالمنظومة',
];

function generateAIReply(query: string, govName: string): Omit<ChatMessage, 'id' | 'role'> {
  const q = query.toLowerCase();

  if (q.includes('فكرة') || q.includes('لجنة') || q.includes('مشروع') || q.includes('project') || q.includes('overview')) {
    return {
      text: `المنظومة الرقمية لنقابة المهندسين المصرية هي منصة تحول رقمي مؤسسية غير مالية 100%، تنطلق من محافظة ${govName} وتتوسع لـ 27 محافظة.\nتجمع 4 واجهات مترابطة (الويب، تطبيق الموبايل APK، بوابة الموردين، ولوحة الإدارة) على قاعدة بيانات مركزية واحدة، مع بطاقات QR مستقلة لكل فرد من الأسرة.`,
      actionTab: 'home',
      actionLabel: 'العودة للرئيسية',
    };
  }

  if (q.includes('طبي') || q.includes('مستشفى') || q.includes('تحاليل') || q.includes('صيدلي') || q.includes('خصم') || q.includes('discount') || q.includes('medical')) {
    return {
      text: `أبرز التعاقدات المعتمدة حالياً في نطاق ${govName}:\n• معامل المختبر للتحاليل (دمنهور / كفر الدوار): خصم 30%\n• مستشفى دار الشفاء التخصصي (دمنهور): خصم 25% على الكشف والعمليات\n• مركز أوتو كير لصيانة السيارات: خصم 20%\n• صيدليات العزبي وتكنو هوم: خصم 15%\nيمكنك التصفية حسب القطاع والمركز وتفعيل رمز الخصم مباشرة.`,
      actionTab: 'discounts',
      actionLabel: 'فتح الدليل الطبي والخصومات',
    };
  }

  if (q.includes('qr') || q.includes('بطاق') || q.includes('أسرة') || q.includes('عائل') || q.includes('هوية') || q.includes('دخول')) {
    return {
      text: `لإصدار بطاقة QR مستقلة لك ولأسرتك:\n1. افتح "بطاقتي وأسرتي" وسجّل الدخول (أو استخدم الحساب التجريبي member.demo@syndicate.eg).\n2. أضف الزوج/الزوجة أو الأبناء أو الوالدين مع مستند إثبات القرابة.\n3. اضغط "تفعيل رمز QR" ليتم إصدار رمز مؤقت موقّع بـ HMAC-SHA256 صالح لمدة 15 دقيقة دون كشف الرقم القومي.`,
      actionTab: 'identity',
      actionLabel: 'فتح بطاقتي وأسرتي',
    };
  }

  if (q.includes('مورد') || q.includes('تعاقد') || q.includes('عقد') || q.includes('vendor')) {
    return {
      text: `تتم دورة اعتماد الموردين في 5 مراحل صارمة:\n1. تسجيل المنشأة والفروع.\n2. إدخال مصفوفة الخصومات.\n3. توليد عقد PDF رسمي من النظام.\n4. طباعة العقد وتوقيعه وختمه ورفعه للمراجعة النقابية.\n5. الاعتماد والنشر (LIVE) مع تفعيل فحص بطاقات QR بالفرع.\n(الحساب التجريبي: vendor.damanhour@demo.syndicate.eg)`,
      actionTab: 'vendor',
      actionLabel: 'فتح بوابة الموردين',
    };
  }

  if (q.includes('إدار') || q.includes('رقاب') || q.includes('admin') || q.includes('mfa')) {
    return {
      text: `لوحة الإدارة والدعم تتيح فحص طلبات الأسرة، اعتماد عقود الموردين، مراجعة تعديلات الخصومات، متابعة البلاغات، ومراجعة سجل التدقيق (Audit Log) مع دعم المصادقة الثنائية TOTP MFA.\n(الحساب التجريبي: beheira.admin@demo.syndicate.eg)`,
      actionTab: 'admin',
      actionLabel: 'فتح لوحة الإدارة',
    };
  }

  if (q.includes('وحد') || q.includes('لجان') || q.includes('تعليم') || q.includes('مكتب') || q.includes('وظيف') || q.includes('مناقص') || q.includes('اجتماع')) {
    return {
      text: `تضم المنظومة 9 وحدات متكاملة:\n1. الهوية والأسرة وQR\n2. الخدمات الطبية\n3. الخصومات التجارية\n4. اللجان (8 لجان) والأخبار\n5. المنصة التعليمية للأبناء\n6. المكتبة الهندسية واسأل خبيراً\n7. التوظيف والتدريب والمنح\n8. المناقصات وB2B\n9. الأنشطة الاجتماعية والتطوع.`,
      actionTab: 'committees',
      actionLabel: 'استعراض اللجان والأخبار',
    };
  }

  if (q.includes('أمن') || q.includes('حماي') || q.includes('security') || q.includes('خصوص')) {
    return {
      text: `تعتمد المنظومة على تشفير كلمات المرور بـ scrypt، ومصادقة JWT + TOTP MFA، وتوقيع رموز QR بـ HMAC-SHA256، وعزل المستندات الحساسة في تخزين خاص لا يُفتح إلا بصلاحيات RBAC ونطاق جغرافي موثق.`,
    };
  }

  return {
    text: `أهلاً بك! أنا المساعد الذكي لمنظومة نقابة المهندسين (نطاق ${govName}).\nيمكنني مساعدتك في:\n• استكشاف الخصومات الطبية والتجارية\n• شرح خطوات بطاقة QR والأسرة\n• تجربة بوابة الموردين ولوحة الإدارة\n• تلخيص المشروع أمام لجنة التقييم.\nجرّب اختيار أحد الأسئلة السريعة بالأسفل أو اكتب سؤالك.`,
  };
}

export function AIAssistant({
  onNavigate,
  currentGovName,
}: {
  onNavigate: (tab: string) => void;
  currentGovName: string;
}) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      role: 'assistant',
      text: `مرحباً بك في المنظومة الرقمية لنقابة المهندسين! أنا المساعد الذكي (AI) لمساعدتك في استكشاف الخدمات أو تقديم المشروع أمام اللجنة. كيف أساعدك الآن؟`,
    },
  ]);

  const sendMessage = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = { id: Date.now(), role: 'user', text: trimmed };
    const reply = generateAIReply(trimmed, currentGovName);
    const botMsg: ChatMessage = { id: Date.now() + 1, role: 'assistant', ...reply };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  return (
    <div className="fixed bottom-5 left-5 z-50" dir="rtl">
      {!open ? (
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2.5 bg-[#0F2744] hover:bg-[#1E3A5F] text-white px-4 py-3 rounded-full shadow-2xl border-2 border-[#C59B27] transition-transform hover:scale-105 cursor-pointer"
          aria-label="فتح المساعد الذكي AI"
        >
          <Sparkles className="w-5 h-5 text-[#E5C158]" />
          <span className="text-sm font-bold">المساعد الذكي AI</span>
        </button>
      ) : (
        <div className="w-[340px] sm:w-[390px] bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[540px]">
          {/* Header */}
          <div className="bg-[#0B1E36] text-white px-4 py-3 flex items-center justify-between border-b border-[#C59B27]/40">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#C59B27]/20 border border-[#C59B27] flex items-center justify-center">
                <Bot className="w-4 h-4 text-[#E5C158]" />
              </div>
              <div>
                <p className="text-sm font-extrabold">المساعد الذكي للمنظومة (AI)</p>
                <p className="text-[10px] text-slate-300">استكشاف الخدمات • الشكاوى بشرياً عبر واتساب</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="p-1 rounded-lg hover:bg-white/10 text-slate-300"
              aria-label="إغلاق"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-[#F4F6F9]">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.role === 'user' ? 'items-start' : 'items-end'}`}
              >
                <div
                  className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line shadow-sm ${
                    m.role === 'user'
                      ? 'bg-[#0F2744] text-white rounded-tr-none'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none'
                  }`}
                >
                  {m.text}
                  {m.actionTab && (
                    <button
                      onClick={() => {
                        onNavigate(m.actionTab!);
                        setOpen(false);
                      }}
                      className="mt-2.5 w-full flex items-center justify-center gap-1.5 bg-[#F7EFE0] hover:bg-[#C59B27] text-[#0F2744] hover:text-white border border-[#C59B27]/50 rounded-lg px-2.5 py-1.5 font-bold transition-colors cursor-pointer"
                    >
                      <span>{m.actionLabel}</span>
                      <ArrowUpLeft className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Quick prompts */}
          <div className="px-3 py-2 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto">
            {QUICK_PROMPTS.map((qp) => (
              <button
                key={qp}
                onClick={() => sendMessage(qp)}
                className="shrink-0 text-[11px] font-semibold bg-slate-100 hover:bg-[#0F2744] hover:text-white text-slate-700 px-2.5 py-1 rounded-full transition-colors cursor-pointer"
              >
                {qp}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-2.5 bg-white border-t border-slate-200 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="اسأل عن أي خدمة أو قسم..."
              className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#C59B27]"
            />
            <button
              type="submit"
              className="bg-[#C59B27] hover:bg-[#9A7414] text-white p-2 rounded-xl cursor-pointer"
              aria-label="إرسال"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
