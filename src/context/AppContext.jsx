import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

export function AppProvider({ children }) {
  const [role, setRole] = useState(null);
  const [screen, setScreen] = useState('role');
  const [user, setUser] = useState('Ravi Mehra');
  const [dark, setDark] = useState(false);
  const [large, setLarge] = useState(false);
  const [reportAnalyzed, setReportAnalyzed] = useState(false);
  const [selectedOrgan, setSelectedOrgan] = useState('pancreas');
  const [bodyView, setBodyView] = useState('front');
  const [bodyAngle, setBodyAngle] = useState(0);
  const [toast, setToast] = useState('');
  const toastTimer = useRef(null);

  useEffect(() => {
    document.documentElement.style.setProperty('--fs-scale', large ? '1.1' : '1');
  }, [large]);

  const say = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 2200);
  }, []);

  const nav = useCallback((s) => setScreen(s), []);

  const signOut = useCallback(() => {
    setRole(null);
    setDark(false);
    setLarge(false);
    setReportAnalyzed(false);
    nav('role');
  }, [nav]);

  return (
    <Ctx.Provider value={{
      role, setRole,
      screen, setScreen, nav,
      user, setUser,
      dark, setDark,
      large, setLarge,
      reportAnalyzed, setReportAnalyzed,
      selectedOrgan, setSelectedOrgan,
      bodyView, setBodyView,
      bodyAngle, setBodyAngle,
      toast, say,
      signOut
    }}>
      {children}
    </Ctx.Provider>
  );
}
