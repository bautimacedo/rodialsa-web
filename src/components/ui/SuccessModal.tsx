import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message?: string;
}

export const SuccessModal = ({ isOpen, onClose, title, message }: SuccessModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Premium backdrop with intense blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[100] bg-slate-950/40 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Premium Modal */}
          <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.5, type: "spring", stiffness: 350, damping: 30 }}
              className="relative bg-white rounded-3xl shadow-2xl shadow-slate-900/20 max-w-md w-full p-10 pointer-events-auto border border-slate-200/50 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Decorative gradient */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#6CA6E6] via-[#6CA6E6]/80 to-[#6CA6E6]" />
              
              {/* Success icon premium */}
              <div className="flex justify-center mb-8">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
                  className="w-24 h-24 rounded-full bg-gradient-to-br from-green-100 to-green-50 flex items-center justify-center shadow-lg shadow-green-200/50"
                >
                  <CheckCircle className="w-14 h-14 text-green-500" strokeWidth={1.5} />
                </motion.div>
              </div>

              {/* Content */}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-foreground mb-3 tracking-tight">
                  {title}
                </h3>
                {message && (
                  <p className="text-muted-foreground leading-relaxed text-base">
                    {message}
                  </p>
                )}
              </div>

              {/* Premium CTA button */}
              <div className="flex justify-center">
                <Button
                  onClick={onClose}
                  className="bg-gradient-to-r from-[#6CA6E6] to-[#6CA6E6]/90 hover:from-[#6CA6E6]/90 hover:to-[#6CA6E6] text-white min-w-[140px] h-12 text-base font-semibold rounded-xl shadow-lg shadow-[#6CA6E6]/25 hover:shadow-xl hover:shadow-[#6CA6E6]/35 transition-all duration-300"
                >
                  Entendido
                </Button>
              </div>

              {/* Close button premium */}
              <button
                onClick={onClose}
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-secondary/50 hover:bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-all duration-300"
                aria-label="Cerrar"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

