import React, { useState } from 'react';
import { Screen } from './types';
import Dashboard from './screens/Dashboard';
import AddConvert from './screens/AddConvert';
import Profile from './screens/Profile';
import FollowUpLogs from './screens/FollowUpLogs';
import Attendance from './screens/Attendance';
import MilestoneProgress from './screens/MilestoneProgress';

// Global Layout Container
const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark font-display transition-colors duration-200">
      {children}
    </div>
  );
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.DASHBOARD);

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.DASHBOARD:
        return <Dashboard onNavigate={setCurrentScreen} />;
      case Screen.ADD_CONVERT:
        return <AddConvert onBack={() => setCurrentScreen(Screen.DASHBOARD)} />;
      case Screen.PROFILE:
        return <Profile onNavigate={setCurrentScreen} onBack={() => setCurrentScreen(Screen.DASHBOARD)} />;
      case Screen.LOGS:
        return <FollowUpLogs onBack={() => setCurrentScreen(Screen.PROFILE)} />;
      case Screen.ATTENDANCE:
        return <Attendance onBack={() => setCurrentScreen(Screen.DASHBOARD)} />;
      case Screen.MILESTONES:
        return <MilestoneProgress onBack={() => setCurrentScreen(Screen.DASHBOARD)} />;
      default:
        return <Dashboard onNavigate={setCurrentScreen} />;
    }
  };

  return <Layout>{renderScreen()}</Layout>;
}