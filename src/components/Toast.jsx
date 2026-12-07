import { createContext, useContext } from 'react';
import { createPortal } from 'react-dom';
import { Check, TriangleAlert } from 'lucide-react';
import useToast from '../hooks/useToast.js';

const Ctx = createContext(() => {});

export function ToastProvider({ children }) {
  const [toast, show] = useToast();
  return (
    <Ctx.Provider value={show}>
      {children}
      {toast &&
        createPortal(
          <div key={toast.id} className={`toast toast-${toast.type}`} role="status">
            {toast.type === 'error' ? (
              <TriangleAlert size={16} strokeWidth={1.5} />
            ) : (
              <Check size={16} strokeWidth={1.5} />
            )}
            {toast.message}
          </div>,
          document.body
        )}
    </Ctx.Provider>
  );
}

export const useNotify = () => useContext(Ctx);
