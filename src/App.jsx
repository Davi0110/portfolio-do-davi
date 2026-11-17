import { useCallback, useState } from 'react';
import SceneryBackground from './components/background/SceneryBackground';
import TopNavigation from './components/navigation/TopNavigation';
import ProfileSection from './components/profile/ProfileSection';
import WelcomeSection from './components/intro/WelcomeSection';
import ProjectsSection from './components/projects/ProjectsSection';
import SkillsSection from './components/skills/SkillsSection';
import ContactSection from './components/contact/ContactSection';
import NotificationToast from './components/ui/NotificationToast';

export default function App() {
  const [notification, setNotification] = useState('');

  const showNotification = useCallback((message) => {
    setNotification(message);
  }, []);

  const dismissNotification = useCallback(() => {
    setNotification('');
  }, []);

  return (
    <>
      <SceneryBackground />
      <div className="app-shell">
        <TopNavigation />
        <main className="page-content">
          <section className="home-section" id="inicio">
            <ProfileSection onNotify={showNotification} />
            <WelcomeSection />
          </section>
          <ProjectsSection />
          <SkillsSection />
          <ContactSection onNotify={showNotification} />
        </main>
      </div>
      <NotificationToast
        message={notification}
        onDismiss={dismissNotification}
      />
    </>
  );
}
