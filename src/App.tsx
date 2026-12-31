import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  CapaAction,
  CapaStatus,
  Hazard,
  Incident,
  IncidentStatus,
  Inspection,
  ModuleId,
  Permit,
  PermitStatus,
  ReadinessAssessment,
  SafetyProject,
  SaforaState,
  SiteId,
} from './types/safety';
import { INITIAL_STATE } from './data/seedData';
import { Sidebar } from './components/layout/Sidebar';
import { Topbar } from './components/layout/Topbar';
import { CommandPalette } from './components/layout/CommandPalette';
import { DashboardView } from './views/DashboardView';
import { MonitoringView } from './views/MonitoringView';
import { IncidentsView } from './views/IncidentsView';
import { InspectionsView } from './views/InspectionsView';
import { PermitsView } from './views/PermitsView';
import { HazardsView } from './views/HazardsView';
import { RiskAssessmentView } from './views/RiskAssessmentView';
import { CapaView } from './views/CapaView';
import { ProjectsView } from './views/ProjectsView';
import { ReadinessView } from './views/ReadinessView';
import { FollowUpChecklistView } from './views/FollowUpChecklistView';
import { ActionPlanView } from './views/ActionPlanView';
import { TrainingView } from './views/TrainingView';
import { AssetsView } from './views/AssetsView';
import { EmergencyView } from './views/EmergencyView';
import { SafetyResourcesView } from './views/SafetyResourcesView';
import { ReportsView } from './views/ReportsView';
import { AccessDeniedCard, AdminUsersView } from './views/AdminUsersView';
import { LoginView } from './views/LoginView';
import { SplashScreen } from './components/ui/SplashScreen';
import { OnboardingView } from './views/OnboardingView';
import { AuthSession, clearSession, loadActiveSession } from './utils/auth';
import { canAccessModule } from './utils/rbac';

const STORAGE_KEY = 'safora-ehs-state-v1';
const THEME_KEY = 'safora-ehs-theme';
const ONBOARDING_KEY = 'casevia-onboarding-complete';

function loadInitialState(): SaforaState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SaforaState>;
      return {
        ...INITIAL_STATE,
        ...parsed,
        projects: parsed.projects ?? INITIAL_STATE.projects,
        readiness: parsed.readiness ?? INITIAL_STATE.readiness,
      };
    }
  } catch {
    // ignore storage errors
  }
  return INITIAL_STATE;
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [showOnboarding, setShowOnboarding] = useState<boolean>(() => {
    try {
      return localStorage.getItem(ONBOARDING_KEY) !== 'true';
    } catch {
      return true;
    }
  });
  const [user, setUser] = useState<AuthSession | null>(loadActiveSession);
  const [state, setState] = useState<SaforaState>(loadInitialState);
  const [activeModule, setActiveModule] = useState<ModuleId>('dashboard');
  const [siteFilter, setSiteFilter] = useState<SiteId>('all');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved) return saved === 'dark';
    } catch {
      // ignore
    }
    return false;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [darkMode]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((v) => !v);
      }
      if (e.key === 'Escape') {
        setCommandOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!user) return;
    const interval = setInterval(() => {
      if (!loadActiveSession()) {
        setUser(null);
        setToast('Your session has expired. Please sign in again.');
      }
    }, 30_000);
    return () => clearInterval(interval);
  }, [user]);

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const handleLogin = (session: AuthSession) => {
    setUser(session);
    showToast(`Signed in securely as ${session.name}.`);
  };

  const handleLogout = () => {
    clearSession();
    setUser(null);
    setActiveModule('dashboard');
    setMobileMenuOpen(false);
    showToast('You have been signed out safely.');
  };

  // Handlers
  const handleAddIncident = (incident: Incident) => {
    setState((prev) => ({
      ...prev,
      incidents: [incident, ...prev.incidents],
      notifications: [
        {
          id: `n-${Date.now()}`,
          title: `New ${incident.severity} Incident`,
          message: `${incident.id}: ${incident.title}`,
          time: 'Just now',
          type: incident.severity === 'Critical' ? 'alert' : 'warning',
          read: false,
          module: 'incidents',
        },
        ...prev.notifications,
      ],
    }));
    showToast(`Incident ${incident.id} logged and EHS team notified.`);
  };

  const handleUpdateIncidentStatus = (id: string, status: IncidentStatus) => {
    setState((prev) => ({
      ...prev,
      incidents: prev.incidents.map((i) => (i.id === id ? { ...i, status } : i)),
    }));
    showToast(`${id} moved to "${status}".`);
  };

  const handleUpdateIncidentRootCause = (id: string, rootCause: string) => {
    setState((prev) => ({
      ...prev,
      incidents: prev.incidents.map((i) => (i.id === id ? { ...i, rootCause } : i)),
    }));
    showToast(`Root cause updated for ${id}.`);
  };

  const handleAddInspection = (inspection: Inspection) => {
    setState((prev) => ({
      ...prev,
      inspections: [inspection, ...prev.inspections],
      notifications: [
        {
          id: `n-${Date.now()}`,
          title: `Inspection Completed (${inspection.score}%)`,
          message: `${inspection.id}: ${inspection.title}`,
          time: 'Just now',
          type: inspection.score >= 90 ? 'success' : 'warning',
          read: false,
          module: 'inspections',
        },
        ...prev.notifications,
      ],
    }));
    showToast(`Inspection ${inspection.id} saved with score ${inspection.score}%.`);
  };

  const handleAddPermit = (permit: Permit) => {
    setState((prev) => ({
      ...prev,
      permits: [permit, ...prev.permits],
    }));
    showToast(`Permit request ${permit.id} submitted for approval.`);
  };

  const handleUpdatePermitStatus = (id: string, status: PermitStatus) => {
    setState((prev) => ({
      ...prev,
      permits: prev.permits.map((p) => (p.id === id ? { ...p, status } : p)),
    }));
    showToast(`Permit ${id} updated to "${status}".`);
  };

  const handleAddHazard = (hazard: Hazard) => {
    setState((prev) => ({
      ...prev,
      hazards: [hazard, ...prev.hazards],
    }));
    showToast(`Hazard ${hazard.id} added to register.`);
  };

  const handleAddCapa = (action: CapaAction) => {
    setState((prev) => ({
      ...prev,
      capa: [action, ...prev.capa],
    }));
    showToast(`CAPA ${action.id} created and assigned.`);
  };

  const handleUpdateCapaStatus = (id: string, status: CapaStatus) => {
    setState((prev) => ({
      ...prev,
      capa: prev.capa.map((c) => (c.id === id ? { ...c, status } : c)),
    }));
    showToast(`${id} advanced to "${status}".`);
  };

  const handleAddProject = (project: SafetyProject) => {
    setState((prev) => ({
      ...prev,
      projects: [project, ...prev.projects],
    }));
    showToast(`Project ${project.id} created.`);
  };

  const handleAddReadiness = (assessment: ReadinessAssessment) => {
    setState((prev) => ({
      ...prev,
      readiness: [assessment, ...prev.readiness],
    }));
    showToast(`Readiness assessment ${assessment.id} saved (${assessment.overallScore}%).`);
  };

  const handleUpdateProject = (
    projectId: string,
    updater: (project: SafetyProject) => SafetyProject
  ) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === projectId ? updater(p) : p)),
    }));
  };

  const handleToggleMilestone = (projectId: string, milestoneId: string) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === projectId
          ? {
              ...p,
              milestones: p.milestones.map((m) =>
                m.id === milestoneId ? { ...m, done: !m.done } : m
              ),
            }
          : p
      ),
    }));
  };

  const handleRenewTraining = (id: string) => {
    const today = new Date();
    const nextYear = new Date(today.getFullYear() + 1, today.getMonth(), today.getDate());
    setState((prev) => ({
      ...prev,
      training: prev.training.map((t) =>
        t.id === id
          ? {
              ...t,
              status: 'Valid',
              progress: 100,
              completedDate: today.toISOString().slice(0, 10),
              expiryDate: nextYear.toISOString().slice(0, 10),
            }
          : t
      ),
    }));
    showToast('Certification renewed for 12 months.');
  };

  const handleInspectAsset = (id: string) => {
    const today = new Date();
    const nextMonth = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);
    setState((prev) => ({
      ...prev,
      assets: prev.assets.map((a) =>
        a.id === id
          ? {
              ...a,
              status: 'Operational',
              lastInspection: today.toISOString().slice(0, 10),
              nextInspection: nextMonth.toISOString().slice(0, 10),
            }
          : a
      ),
    }));
    showToast('Asset inspection logged — marked Operational.');
  };

  const handleMarkAllRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  const handleQuickReport = () => {
    setActiveModule('incidents');
    setReportModalOpen(true);
  };

  const counts = {
    openIncidents: state.incidents.filter((i) => i.status !== 'Closed').length,
    pendingPermits: state.permits.filter((p) => p.status === 'Pending').length,
    openCapa: state.capa.filter((c) => c.status !== 'Closed').length,
    overdueTraining: state.training.filter((t) => t.status === 'Overdue').length,
  };

  const handleCompleteOnboarding = () => {
    try {
      localStorage.setItem(ONBOARDING_KEY, 'true');
    } catch {
      // ignore storage errors
    }
    setShowOnboarding(false);
  };

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  if (showOnboarding) {
    return <OnboardingView onComplete={handleCompleteOnboarding} />;
  }

  if (!user) {
    return (
      <LoginView
        onLogin={handleLogin}
        darkMode={darkMode}
        onToggleDark={() => setDarkMode((v) => !v)}
      />
    );
  }

  const isAdmin = user.accessLevel === 'admin';

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Sidebar
        active={activeModule}
        onSelect={(mod) => {
          if (!canAccessModule(user.accessLevel, mod)) {
            showToast('Admin access required for that module.');
            return;
          }
          setActiveModule(mod);
        }}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((v) => !v)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        counts={counts}
        user={user}
        onLogout={handleLogout}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          siteFilter={siteFilter}
          onSiteChange={setSiteFilter}
          darkMode={darkMode}
          onToggleDark={() => setDarkMode((v) => !v)}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onOpenCommand={() => setCommandOpen(true)}
          onQuickReport={handleQuickReport}
          notifications={state.notifications}
          onMarkAllRead={handleMarkAllRead}
          onNavigate={setActiveModule}
          accessLevel={user.accessLevel}
        />

        <main className="mx-auto w-full max-w-[1440px] flex-1 p-4 sm:p-6 lg:p-7">
          {activeModule === 'dashboard' && (
            <DashboardView
              state={state}
              siteFilter={siteFilter}
              onNavigate={setActiveModule}
              onOpenReportModal={handleQuickReport}
              darkMode={darkMode}
            />
          )}
          {activeModule === 'monitoring' && (
            <MonitoringView
              siteFilter={siteFilter}
              onEscalateAlert={(title, sId, area) => {
                handleAddIncident({
                  id: `INC-${Math.floor(2500 + Math.random() * 499)}`,
                  title,
                  siteId: sId,
                  area,
                  type: 'Environmental',
                  severity: 'High',
                  status: 'Open',
                  reportedBy: user.name,
                  reportedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
                  description: 'Automatically escalated from Live Safety Status Monitoring alert.',
                  immediateAction: 'Zone flagged for immediate inspection and containment.',
                  injuries: 0,
                  recordable: false,
                });
                setActiveModule('incidents');
              }}
            />
          )}
          {activeModule === 'incidents' && (
            <IncidentsView
              incidents={state.incidents}
              siteFilter={siteFilter}
              onAdd={handleAddIncident}
              onUpdateStatus={handleUpdateIncidentStatus}
              onUpdateRootCause={handleUpdateIncidentRootCause}
              onEscalateCapa={handleAddCapa}
              reportModalOpen={reportModalOpen}
              setReportModalOpen={setReportModalOpen}
              isAdmin={isAdmin}
            />
          )}
          {activeModule === 'inspections' && (
            <InspectionsView
              inspections={state.inspections}
              siteFilter={siteFilter}
              onAdd={handleAddInspection}
              onCreateCapa={handleAddCapa}
            />
          )}
          {activeModule === 'permits' && (
            <PermitsView
              permits={state.permits}
              siteFilter={siteFilter}
              onAdd={handleAddPermit}
              onUpdateStatus={handleUpdatePermitStatus}
              isAdmin={isAdmin}
            />
          )}
          {activeModule === 'hazards' && (
            <HazardsView
              hazards={state.hazards}
              siteFilter={siteFilter}
              onAdd={handleAddHazard}
              isAdmin={isAdmin}
            />
          )}
          {activeModule === 'risk' && (
            <RiskAssessmentView
              hazards={state.hazards}
              siteFilter={siteFilter}
              isAdmin={isAdmin}
              onAddHazard={handleAddHazard}
              onEscalateCapa={handleAddCapa}
            />
          )}
          {activeModule === 'capa' && (
            <CapaView
              actions={state.capa}
              siteFilter={siteFilter}
              onAdd={handleAddCapa}
              onUpdateStatus={handleUpdateCapaStatus}
              isAdmin={isAdmin}
            />
          )}
          {activeModule === 'projects' && (
            <ProjectsView
              projects={state.projects}
              siteFilter={siteFilter}
              isAdmin={isAdmin}
              onAddProject={handleAddProject}
              onToggleMilestone={handleToggleMilestone}
              onUpdateProject={handleUpdateProject}
            />
          )}
          {activeModule === 'readiness' && (
            <ReadinessView
              assessments={state.readiness}
              siteFilter={siteFilter}
              darkMode={darkMode}
              onAdd={handleAddReadiness}
            />
          )}
          {activeModule === 'followup' && (
            <FollowUpChecklistView
              state={state}
              user={user}
              siteFilter={siteFilter}
              onNavigate={setActiveModule}
            />
          )}
          {activeModule === 'actions' && (
            <ActionPlanView siteFilter={siteFilter} isAdmin={isAdmin} />
          )}
          {activeModule === 'training' && (
            <TrainingView
              records={state.training}
              siteFilter={siteFilter}
              onRenew={handleRenewTraining}
              isAdmin={isAdmin}
            />
          )}
          {activeModule === 'assets' && (
            <AssetsView
              assets={state.assets}
              siteFilter={siteFilter}
              onInspectAsset={handleInspectAsset}
            />
          )}
          {activeModule === 'emergency' && <EmergencyView />}
          {activeModule === 'resources' && <SafetyResourcesView />}
          {activeModule === 'reports' &&
            (isAdmin ? <ReportsView state={state} /> : <AccessDeniedCard />)}
          {activeModule === 'admin' &&
            (isAdmin ? (
              <AdminUsersView currentUser={user} onShowToast={showToast} />
            ) : (
              <AccessDeniedCard />
            ))}
        </main>
      </div>

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onNavigate={(mod) => {
          if (!canAccessModule(user.accessLevel, mod)) {
            showToast('Admin access required for that module.');
            return;
          }
          setActiveModule(mod);
        }}
        onQuickReport={handleQuickReport}
        state={state}
        isAdmin={isAdmin}
      />

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-xl dark:bg-emerald-950">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
