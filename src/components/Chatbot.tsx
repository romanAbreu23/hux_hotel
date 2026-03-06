import { useState } from 'react';
import { MessageSquare, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { faqs } from '@/data/content';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export default function Chatbot() {
  const { language, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const whatsappUrl = `https://wa.me/529512513404?text=${encodeURIComponent(
    t('whatsapp.message')
  )}`;

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-20 right-4 sm:bottom-24 sm:right-6 z-40 w-11 h-11 sm:w-12 sm:h-12 bg-[#11569C] rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl"
        aria-label="Chat"
      >
        <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
      </button>

      {/* Chat Dialog */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md w-[calc(100%-2rem)] max-w-[calc(100%-2rem)] bg-white rounded-2xl p-0 overflow-hidden mx-auto">
          <DialogHeader className="bg-gradient-to-r from-[#1B1464] to-[#11569C] p-4 sm:p-6">
            <DialogTitle className="text-white text-lg sm:text-xl font-bold flex items-center gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/20 rounded-full flex items-center justify-center">
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              {t('chatbot.title')}
            </DialogTitle>
          </DialogHeader>

          <div className="p-4 sm:p-6 max-h-[50vh] sm:max-h-[60vh] overflow-y-auto">
            <h3 className="text-[#1B1464] font-semibold mb-4 text-sm uppercase tracking-wide">
              {t('chatbot.faqTitle')}
            </h3>

            <div className="space-y-3">
              {faqs.map((faq) => (
                <div
                  key={faq.id}
                  className="bg-gray-50 rounded-xl p-3 sm:p-4 hover:bg-[#29ABE2]/10 transition-colors cursor-pointer group"
                >
                  <p className="text-[#1B1464] font-medium text-sm mb-1 sm:mb-2 group-hover:text-[#11569C]">
                    {language === 'es' ? faq.question : faq.questionEn}
                  </p>
                  <p className="text-gray-600 text-xs sm:text-sm">
                    {language === 'es' ? faq.answer : faq.answerEn}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-gray-200">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 sm:py-3 bg-[#25D366] text-white font-semibold rounded-xl transition-all hover:scale-[1.02] hover:shadow-lg text-sm sm:text-base"
              >
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                {t('chatbot.talkHuman')}
              </a>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
