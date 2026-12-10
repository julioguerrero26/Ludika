/**
 * @file App.tsx
 * Componente raíz de la aplicación. Define los proveedores globales de
 * configuración/idioma y de autenticación, y orquesta la navegación por
 * pestañas entre las páginas (inicio, lecciones, quizzes, progreso y admin).
 * La navegación es de estado local (`currentTab`), no usa router.
 */
import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { SettingsProvider, useI18n } from './context/SettingsContext';
import { Navbar } from './components/Navbar';
import { AuthModal } from './components/AuthModal';
import { HomePage } from './pages/HomePage';
import { QuizzesPage } from './pages/QuizzesPage';
import { QuizPlayPage } from './pages/QuizPlayPage';
import { LessonsPage } from './pages/LessonsPage';
import { ProgressPage } from './pages/ProgressPage';
import { AdminPage } from './pages/AdminPage';
import { CulturalArea } from './types';
import { useAuth } from './context/AuthContext';
import { QuetzalcoatlCompanion } from './components/Quetzalcoatl';
import { GrecaDivider, MexicanRibbon } from './components/MexicanMotifs';

/**
 * Contenedor principal de la aplicación autenticada.
 *
 * Mantiene el estado de navegación (pestaña activa), el área cultural y el
 * quiz seleccionados, además de controlar la visibilidad del modal de auth.
 * Renderiza la barra de navegación, la página correspondiente, el pie de
 * página y el compañero Quetzalcóatl.
 *
 * @returns El layout completo con la página activa según `currentTab`.
 */
export const MainContent: React.FC = () => {
  /** Usuario autenticado actual (o `null` si es invitado). */
  const { user } = useAuth();
  /** Función de traducción del idioma activo. */
  const { t } = useI18n();
  /** Pestaña visible actualmente; controla qué página se monta. */
  const [currentTab, setCurrentTab] = useState<'home' | 'lessons' | 'quizzes' | 'progress' | 'quiz-play' | 'admin'>('home');
  /** Área cultural usada como filtro inicial al navegar a quizzes/lecciones. */
  const [selectedArea, setSelectedArea] = useState<CulturalArea | null>(null);
  /** Identificador del quiz que se está jugando en la pestaña `quiz-play`. */
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);
  /** Controla si el modal de autenticación está abierto. */
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  /**
   * Selecciona un área cultural y navega a la lista de quizzes filtrada.
   *
   * @param area - Área cultural elegida.
   */
  const handleSelectArea = (area: CulturalArea) => {
    setSelectedArea(area);
    setCurrentTab('quizzes');
  };

  /**
   * Abre la pantalla de juego de un quiz concreto.
   *
   * @param quizId - Identificador del quiz a jugar.
   */
  const handleSelectQuiz = (quizId: string) => {
    setActiveQuizId(quizId);
    setCurrentTab('quiz-play');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFCF5] bg-mexico-pattern">
      <Navbar
        currentTab={currentTab}
        setCurrentTab={(tab) => {
          // Al cambiar de pestaña desde la navbar se limpia el filtro de área.
          setSelectedArea(null);
          setCurrentTab(tab as any);
        }}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-5 sm:px-6 lg:px-8 pt-8">
        {/* Página de inicio: permite navegar a lecciones/quizzes y elegir área. */}
        {currentTab === 'home' && (
          <HomePage
            onSelectArea={handleSelectArea}
            onNavigate={(tab) => setCurrentTab(tab as any)}
            onSelectQuiz={handleSelectQuiz}
          />
        )}

        {/* Listado de quizzes, opcionalmente filtrado por el área elegida. */}
        {currentTab === 'quizzes' && (
          <QuizzesPage
            selectedArea={selectedArea}
            onSelectQuiz={handleSelectQuiz}
          />
        )}

        {/* Juego del quiz; solo se muestra si hay un quiz activo. */}
        {currentTab === 'quiz-play' && activeQuizId && (
          <QuizPlayPage
            quizId={activeQuizId}
            onBack={() => setCurrentTab('quizzes')}
            onOpenAuth={() => setIsAuthOpen(true)}
          />
        )}

        {/* Listado de lecciones, también filtrable por área cultural. */}
        {currentTab === 'lessons' && (
          <LessonsPage
            selectedArea={selectedArea}
            onOpenAuth={() => setIsAuthOpen(true)}
          />
        )}

        {/* Progreso personal y clasificación del usuario. */}
        {currentTab === 'progress' && <ProgressPage />}
        {/* Panel de administración: restringido al rol "administrador". */}
        {currentTab === 'admin' && user?.role === 'administrador' && <AdminPage />}
      </main>

      <footer className="bg-ludika-rose/70 border-t border-ludika-line mt-12">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 pt-5 pb-7 text-center text-xs text-slate-600 space-y-3">
          <GrecaDivider label={t('footer.divider')} />
          <p className="font-semibold text-ludika-night">
            {t('footer.tagline')}
          </p>
          <p className="text-[11px] text-ludika-plum/80">
            {t('footer.school')}
          </p>
        </div>
        <MexicanRibbon />
      </footer>

      <QuetzalcoatlCompanion
        currentTab={currentTab}
        onNavigate={(tab) => {
          // El compañero también limpia el filtro de área al navegar.
          setSelectedArea(null);
          setCurrentTab(tab as any);
        }}
      />

      {/* Modal global de inicio de sesión / registro. */}
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
};

/**
 * Componente raíz exportado. Envuelve la app con los proveedores de
 * configuración/idioma (`SettingsProvider`) y de autenticación (`AuthProvider`)
 * para que el resto de la aplicación consuma sus contextos.
 *
 * @returns El árbol de proveedores con `MainContent` como contenido.
 */
export function App() {
  return (
    <SettingsProvider>
      <AuthProvider>
        <MainContent />
      </AuthProvider>
    </SettingsProvider>
  );
}

export default App;
