import React, { useEffect, useMemo, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  Award,
  BarChart3,
  Briefcase,
  CheckCircle2,
  Database,
  ExternalLink,
  FileText,
  FolderKanban,
  GraduationCap,
  LayoutDashboard,
  Loader2,
  LogOut,
  Plus,
  Save,
  Settings,
  Sparkles,
  Trash2,
  Upload,
  Wrench,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { usePortfolio } from '../context/PortfolioContext';
import { ASSET_CHECKLIST } from '../data/defaultPortfolioData';
import { getLocalAnalyticsEvents } from '../lib/analytics';
import { AUTHORIZED_ADMIN_EMAIL, supabase } from '../lib/supabase';
import { applySeo } from '../lib/seo';
import type {
  AnalyticsEventRecord,
  CardTheme,
  EducationItem,
  ExperienceItem,
  ProjectItem,
  ServiceItem,
  SkillCategory,
  SkillItem,
} from '../types/portfolio';

type AdminTab =
  | 'overview'
  | 'projects'
  | 'content'
  | 'skills'
  | 'services'
  | 'experience'
  | 'education'
  | 'certificates'
  | 'analytics'
  | 'settings';

const SKILL_CATEGORIES: SkillCategory[] = [
  'Programming Languages',
  'Frameworks & Libraries',
  'Databases & Backend',
  'Other Technical Skills',
  'Areas of Strength',
  'Development Tools',
];

function createBlankProject(nextOrder: number): ProjectItem {
  return {
    id: `local-${Date.now()}`,
    slug: `new-project-${Date.now().toString().slice(-4)}`,
    code_number: String(nextOrder).padStart(2, '0'),
    title: 'New Project',
    classification: 'Full-Stack Web Application',
    project_type: 'Web application',
    institution_or_client: '',
    short_description: '',
    editorial_tagline: '',
    problem_solved: '',
    role_title: 'Sole Developer',
    contributions: ['Requirements gathering', 'Frontend & backend implementation', 'Deployment'],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    features: [{ group: 'Core Features', items: ['Responsive interface', 'Backend integration'] }],
    technical_details: ['Designed relational PostgreSQL schema and role-based policies.'],
    live_url: null,
    github_url: null,
    status: 'Live & Deployed',
    card_theme: 'cobalt',
    cover_image_url: null,
    is_placeholder_visual: true,
    placeholder_note: 'Upload verified screenshot below.',
    featured: true,
    sort_order: nextOrder,
  };
}

export const AdminDashboardPage: React.FC = () => {
  const { user, isAuthorizedAdmin, authLoading, signOut } = useAuth();
  const {
    profile,
    about,
    projects,
    skills,
    services,
    experiences,
    education,
    schemaReady,
    saveProfile,
    saveAbout,
    upsertProject,
    deleteProject,
    upsertSkill,
    deleteSkill,
    upsertService,
    deleteService,
    upsertExperience,
    deleteExperience,
    upsertEducation,
    deleteEducation,
    uploadAssetFile,
  } = usePortfolio();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [toast, setToast] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  // Editable Form States
  const [profileDraft, setProfileDraft] = useState(profile);
  const [aboutDraft, setAboutDraft] = useState(about);
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);

  // New Skill Draft
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState<SkillCategory>('Programming Languages');
  const [newSkillLevel, setNewSkillLevel] = useState('');

  // New Service Draft
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);

  // Analytics State
  const [analyticsEvents, setAnalyticsEvents] = useState<AnalyticsEventRecord[]>([]);
  const [loadingAnalytics, setLoadingAnalytics] = useState(false);

  useEffect(() => {
    setProfileDraft(profile);
  }, [profile]);

  useEffect(() => {
    setAboutDraft(about);
  }, [about]);

  useEffect(() => {
    return applySeo({
      title: 'Admin Dashboard | Adebowale Adeyinka',
      description: 'Private portfolio content management dashboard.',
      path: '/admin',
      robots: 'noindex, nofollow',
    });
  }, []);

  const showMessage = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 4500);
  };

  useEffect(() => {
    if (activeTab !== 'analytics' && activeTab !== 'overview') return;

    const loadAnalytics = async () => {
      setLoadingAnalytics(true);
      const localEvents = getLocalAnalyticsEvents();
      if (supabase && schemaReady) {
        const { data } = await supabase
          .from('analytics_events')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(400);
        if (data && data.length > 0) {
          setAnalyticsEvents(data as AnalyticsEventRecord[]);
          setLoadingAnalytics(false);
          return;
        }
      }
      setAnalyticsEvents(localEvents);
      setLoadingAnalytics(false);
    };

    void loadAnalytics();
  }, [activeTab, schemaReady]);

  const analyticsSummary = useMemo(() => {
    const totalPageViews = analyticsEvents.length;
    const uniqueSessions = new Set(analyticsEvents.map((e) => e.visitor_session_hash)).size;

    const pageCounts = new Map<string, number>();
    const dayCounts = new Map<string, number>();

    for (const ev of analyticsEvents) {
      pageCounts.set(ev.page_path, (pageCounts.get(ev.page_path) || 0) + 1);
      const day = ev.created_at.slice(0, 10);
      dayCounts.set(day, (dayCounts.get(day) || 0) + 1);
    }

    const popularPages = Array.from(pageCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);

    const dailyTrends = Array.from(dayCounts.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .slice(-7);

    return { totalPageViews, uniqueSessions, popularPages, dailyTrends };
  }, [analyticsEvents]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F4EE]">
        <Loader2 className="w-6 h-6 animate-spin text-[#1E3BB8]" />
      </div>
    );
  }

  // Strict Route Guard: Never render admin controls unless verified Supabase Auth session matches AUTHORIZED_ADMIN_EMAIL
  if (!user || !isAuthorizedAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  const navItems: { id: AdminTab; label: string; icon: React.ElementType }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'projects', label: 'Projects', icon: FolderKanban },
    { id: 'content', label: 'Website Content', icon: FileText },
    { id: 'skills', label: 'Skills', icon: Sparkles },
    { id: 'services', label: 'Services', icon: Wrench },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'certificates', label: 'Certificates', icon: Award },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings & CV', icon: Settings },
  ];

  const handleScreenshotUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingProject) return;
    setUploading(true);
    const { url, error } = await uploadAssetFile(file, `projects/${editingProject.slug}`);
    setUploading(false);
    if (url) {
      setEditingProject({
        ...editingProject,
        cover_image_url: url,
        is_placeholder_visual: false,
      });
      showMessage(error ? `Preview image ready (${error})` : 'Project screenshot uploaded to Supabase Storage!');
    } else if (error) {
      showMessage(`Upload failed: ${error}`);
    }
  };

  const handleCvUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const { url, error } = await uploadAssetFile(file, 'cv');
    setUploading(false);
    if (url) {
      const updated = { ...profileDraft, cvUrl: url };
      setProfileDraft(updated);
      await saveProfile(updated);
      showMessage(error || 'Updated CV PDF uploaded and linked across portfolio!');
    } else if (error) {
      showMessage(`CV upload error: ${error}`);
    }
  };

  const handleCertificateUpload = async (eduId: string, file: File) => {
    if (file.type !== 'application/pdf') {
      showMessage('Certificates must be PDF files.');
      return;
    }

    const educationItem = education.find((item) => item.id === eduId);
    if (!educationItem) return;

    setUploading(true);
    const { url, error } = await uploadAssetFile(file, 'certificates');
    setUploading(false);

    if (!url) {
      showMessage(error || 'Certificate upload failed.');
      return;
    }

    const { persistedToDb, error: saveError } = await upsertEducation({
      ...educationItem,
      certificate_url: url,
    });
    showMessage(saveError || (persistedToDb ? 'Certificate uploaded and saved.' : 'Certificate uploaded locally.'));
  };

  const addCertificate = async () => {
    const nextOrder = education.length + 1;
    await upsertEducation({
      id: `edu-local-${Date.now()}`,
      institution: 'Professional Certification',
      short_name: 'CERTIFICATION',
      qualification: 'New Certificate',
      completion_year: String(new Date().getFullYear()),
      grade: null,
      cgpa: null,
      notes: '',
      certificate_url: null,
      sort_order: nextOrder,
    });
    showMessage('New certificate entry added. Upload its PDF below.');
  };

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#171719] flex flex-col lg:flex-row">
      {/* LEFT SIDEBAR */}
      <aside className="w-full lg:w-68 shrink-0 border-b lg:border-b-0 lg:border-r border-[#E4DFD3] bg-[#FCFBF8] p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-[#ECE7DC]">
            <div>
              <p className="font-signature text-3xl text-[#1E3BB8]">Adebowale</p>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#7A756C]">
                Portfolio Admin
              </p>
            </div>
            <Link
              to="/"
              target="_blank"
              className="inline-flex items-center gap-1 rounded-full border border-[#DFD8C8] px-3 py-1 text-[10.5px] font-mono-tech uppercase text-[#55524C] hover:border-[#1E3BB8] hover:text-[#1E3BB8]"
            >
              <span>Site</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>

          <nav className="mt-5 flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`shrink-0 flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1E3BB8] text-white'
                      : 'text-[#4C4943] hover:bg-[#F2EEE5] hover:text-[#171719]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-6 pt-5 border-t border-[#ECE7DC] flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="font-mono-tech text-[9.5px] uppercase tracking-[0.14em] text-[#868279]">
              Signed in as
            </p>
            <p className="text-xs font-medium truncate">{user.email}</p>
          </div>
          <button
            type="button"
            onClick={() => void signOut()}
            title="Sign out"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFD8C8] px-3 py-2 text-xs font-medium text-[#55524C] hover:border-red-600 hover:text-red-700 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT PANEL */}
      <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-6xl">
        {toast && (
          <div className="mb-6 rounded-xl border border-[#1E3BB8]/30 bg-blue-50 px-4 py-3 text-xs font-medium text-[#14287A] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#1E3BB8] shrink-0" />
            <span>{toast}</span>
          </div>
        )}

        {!schemaReady && (
          <div className="mb-6 rounded-2xl border border-amber-300 bg-amber-50/90 p-4 text-xs text-amber-950 flex items-start gap-3">
            <Database className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Supabase SQL Migration Pending Execution</p>
              <p className="mt-0.5 leading-relaxed">
                Run <code className="font-mono-tech bg-white/80 px-1.5 py-0.5 rounded">supabase/migrations/001_initial_schema.sql</code> and{' '}
                <code className="font-mono-tech bg-white/80 px-1.5 py-0.5 rounded">002_seed_data.sql</code> in your Supabase SQL Editor to activate cloud PostgreSQL tables &amp; Storage policies. Changes made now are cached locally until your tables are created.
              </p>
            </div>
          </div>
        )}

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div>
              <h1 className="font-editorial text-3xl sm:text-4xl text-[#171719]">
                Dashboard Overview
              </h1>
              <p className="mt-1 text-sm text-[#55524C]">
                Manage projects, update content, replace your CV, and monitor privacy-friendly visitor
                activity.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8] p-5">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#868279]">
                  Projects
                </p>
                <p className="mt-2 font-editorial text-4xl text-[#171719]">{projects.length}</p>
              </div>
              <div className="rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8] p-5">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#868279]">
                  Services
                </p>
                <p className="mt-2 font-editorial text-4xl text-[#171719]">{services.length}</p>
              </div>
              <div className="rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8] p-5">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#868279]">
                  Total Visits
                </p>
                <p className="mt-2 font-editorial text-4xl text-[#1E3BB8]">
                  {analyticsSummary.uniqueSessions}
                </p>
              </div>
              <div className="rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8] p-5">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#868279]">
                  Page Views
                </p>
                <p className="mt-2 font-editorial text-4xl text-[#171719]">
                  {analyticsSummary.totalPageViews}
                </p>
              </div>
            </div>

            {/* Asset Checklist (Section 17 Requirement) */}
            <div className="rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8] p-6">
              <h2 className="font-editorial text-2xl text-[#171719]">
                Portfolio Asset &amp; Content Readiness Checklist
              </h2>
              <p className="text-xs text-[#6E6A61] mt-1">
                Tracks supplied assets versus clearly labeled placeholders awaiting your final files.
              </p>

              <div className="mt-5 divide-y divide-[#ECE7DC]">
                {ASSET_CHECKLIST.map((item) => (
                  <div key={item.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-[#171719]">{item.item}</p>
                      <p className="text-xs text-[#55524C] mt-0.5">{item.currentState}</p>
                      <p className="font-mono-tech text-[10px] text-[#868279] mt-1">
                        Update path: {item.whereToUpdate}
                      </p>
                    </div>
                    <span
                      className={`self-start sm:self-center shrink-0 rounded-full px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] ${
                        item.category === 'Supplied & Active'
                          ? 'bg-emerald-100 text-emerald-900'
                          : 'bg-amber-100 text-amber-900'
                      }`}
                    >
                      {item.category}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PROJECTS CRUD & SCREENSHOT UPLOADS */}
        {activeTab === 'projects' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-editorial text-3xl sm:text-4xl text-[#171719]">
                  Projects Management
                </h1>
                <p className="text-sm text-[#55524C] mt-1">
                  Add, edit, delete projects, upload screenshots, and attach live demo or GitHub URLs.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingProject(createBlankProject(projects.length + 1))}
                className="inline-flex items-center gap-2 rounded-full bg-[#1E3BB8] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-white cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Project</span>
              </button>
            </div>

            {editingProject ? (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const res = await upsertProject(editingProject);
                  setEditingProject(null);
                  showMessage(
                    res.persistedToDb
                      ? 'Project saved to Supabase PostgreSQL!'
                      : `Project updated in preview${res.error ? ` (${res.error})` : ''}.`
                  );
                }}
                className="rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8] p-6 space-y-5"
              >
                <div className="flex items-center justify-between pb-4 border-b border-[#ECE7DC]">
                  <h2 className="font-editorial text-2xl">
                    Editing: {editingProject.title}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setEditingProject(null)}
                    className="text-xs text-[#6E6A61] hover:text-[#171719] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase mb-1">Project Title</label>
                    <input
                      type="text"
                      required
                      value={editingProject.title}
                      onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                      className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase mb-1">URL Slug</label>
                    <input
                      type="text"
                      required
                      value={editingProject.slug}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-'),
                        })
                      }
                      className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase mb-1">Classification</label>
                    <input
                      type="text"
                      value={editingProject.classification}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, classification: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase mb-1">Card Theme</label>
                    <select
                      value={editingProject.card_theme}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          card_theme: e.target.value as CardTheme,
                        })
                      }
                      className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm"
                    >
                      <option value="cobalt">Cobalt Editorial</option>
                      <option value="sage">Sage Editorial</option>
                      <option value="sand">Warm Sand</option>
                      <option value="cream">Soft Cream</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase mb-1">Live Website Link</label>
                    <input
                      type="url"
                      placeholder="https://..."
                      value={editingProject.live_url || ''}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          live_url: e.target.value.trim() || null,
                        })
                      }
                      className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase mb-1">GitHub Repository Link</label>
                    <input
                      type="url"
                      placeholder="https://github.com/yk-ade/..."
                      value={editingProject.github_url || ''}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          github_url: e.target.value.trim() || null,
                        })
                      }
                      className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono-tech text-[10px] uppercase mb-1">Editorial Tagline</label>
                  <input
                    type="text"
                    value={editingProject.editorial_tagline}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, editorial_tagline: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-[10px] uppercase mb-1">Short Description</label>
                  <textarea
                    rows={3}
                    value={editingProject.short_description}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, short_description: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-[10px] uppercase mb-1">Problem Solved</label>
                  <textarea
                    rows={3}
                    value={editingProject.problem_solved}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, problem_solved: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-[10px] uppercase mb-1">
                    Technologies (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={editingProject.technologies.join(', ')}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        technologies: e.target.value
                          .split(',')
                          .map((t) => t.trim())
                          .filter(Boolean),
                      })
                    }
                    className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm"
                  />
                </div>

                {/* Screenshot Upload */}
                <div className="rounded-xl border border-[#E4DFD3] bg-[#F7F4EE] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold">Project Cover Screenshot</p>
                    <p className="text-[11px] text-[#6E6A61]">
                      Current: {editingProject.cover_image_url || 'Labeled Architectural Placeholder'}
                    </p>
                  </div>
                  <label className="inline-flex items-center gap-2 rounded-full border border-[#1E3BB8] px-4 py-2 text-xs font-semibold text-[#1E3BB8] hover:bg-[#1E3BB8] hover:text-white transition-colors cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploading ? 'Uploading...' : 'Upload Screenshot'}</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleScreenshotUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1E3BB8] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-white cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save Project</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                {projects.map((proj) => (
                  <div
                    key={proj.id}
                    className="rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase text-[#7A756C]">
                        <span>{proj.code_number}</span>
                        <span>·</span>
                        <span>{proj.status}</span>
                      </div>
                      <h3 className="font-editorial text-2xl text-[#171719] mt-0.5">{proj.title}</h3>
                      <p className="text-xs text-[#55524C] mt-1 max-w-xl line-clamp-2">
                        {proj.short_description}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setEditingProject(proj)}
                        className="rounded-xl border border-[#D8D1C2] px-4 py-2 text-xs font-semibold hover:border-[#1E3BB8] cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          if (window.confirm(`Delete "${proj.title}"?`)) {
                            await deleteProject(proj.id);
                            showMessage('Project deleted.');
                          }
                        }}
                        className="rounded-xl border border-red-200 p-2 text-red-700 hover:bg-red-50 cursor-pointer"
                        aria-label={`Delete ${proj.title}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: WEBSITE CONTENT (ABOUT ME & HERO COPY) */}
        {activeTab === 'content' && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await saveProfile(profileDraft);
              const res = await saveAbout(aboutDraft);
              showMessage(
                res.persistedToDb
                  ? 'Website content saved to Supabase!'
                  : 'Website content updated!'
              );
            }}
            className="space-y-6"
          >
            <div>
              <h1 className="font-editorial text-3xl sm:text-4xl text-[#171719]">
                Website Content &amp; About Me
              </h1>
              <p className="text-sm text-[#55524C] mt-1">
                Edit your hero introduction, professional summary, and client delivery statement.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8] p-6 space-y-4">
              <h2 className="font-editorial text-2xl">Hero Section</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono-tech text-[10px] uppercase mb-1">Full Name</label>
                  <input
                    type="text"
                    value={profileDraft.fullName}
                    onChange={(e) => setProfileDraft({ ...profileDraft, fullName: e.target.value })}
                    className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block font-mono-tech text-[10px] uppercase mb-1">Professional Title</label>
                  <input
                    type="text"
                    value={profileDraft.title}
                    onChange={(e) => setProfileDraft({ ...profileDraft, title: e.target.value })}
                    className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block font-mono-tech text-[10px] uppercase mb-1">Hero Headline</label>
                <input
                  type="text"
                  value={profileDraft.heroHeadline}
                  onChange={(e) => setProfileDraft({ ...profileDraft, heroHeadline: e.target.value })}
                  className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block font-mono-tech text-[10px] uppercase mb-1">Supporting Introduction</label>
                <textarea
                  rows={2}
                  value={profileDraft.heroSupporting}
                  onChange={(e) => setProfileDraft({ ...profileDraft, heroSupporting: e.target.value })}
                  className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8] p-6 space-y-4">
              <h2 className="font-editorial text-2xl">About Me Narrative</h2>
              <div>
                <label className="block font-mono-tech text-[10px] uppercase mb-1">
                  Paragraphs (separated by blank line)
                </label>
                <textarea
                  rows={8}
                  value={aboutDraft.paragraphs.join('\n\n')}
                  onChange={(e) =>
                    setAboutDraft({
                      ...aboutDraft,
                      paragraphs: e.target.value
                        .split(/\n\s*\n/)
                        .map((p) => p.trim())
                        .filter(Boolean),
                    })
                  }
                  className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block font-mono-tech text-[10px] uppercase mb-1">
                  Client Experience Statement
                </label>
                <textarea
                  rows={3}
                  value={aboutDraft.clientTrackRecord}
                  onChange={(e) =>
                    setAboutDraft({ ...aboutDraft, clientTrackRecord: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-[#1E3BB8] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Save Content Changes</span>
            </button>
          </form>
        )}

        {/* TAB 4: SKILLS */}
        {activeTab === 'skills' && (
          <div className="space-y-6">
            <div>
              <h1 className="font-editorial text-3xl sm:text-4xl text-[#171719]">
                Skills &amp; Technologies
              </h1>
              <p className="text-sm text-[#55524C] mt-1">
                Add or remove skills across your six categories. Use honest qualitative labels only
                (Intermediate, Advanced, or blank).
              </p>
            </div>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!newSkillName.trim()) return;
                const nextSkill: SkillItem = {
                  id: `local-${Date.now()}`,
                  category: newSkillCategory,
                  name: newSkillName.trim(),
                  level_label: newSkillLevel.trim() || null,
                  sort_order: skills.filter((s) => s.category === newSkillCategory).length + 1,
                };
                await upsertSkill(nextSkill);
                setNewSkillName('');
                setNewSkillLevel('');
                showMessage('Skill added!');
              }}
              className="rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8] p-5 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
            >
              <div>
                <label className="block font-mono-tech text-[10px] uppercase mb-1">Category</label>
                <select
                  value={newSkillCategory}
                  onChange={(e) => setNewSkillCategory(e.target.value as SkillCategory)}
                  className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-xs"
                >
                  {SKILL_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-mono-tech text-[10px] uppercase mb-1">Skill Name</label>
                <input
                  type="text"
                  required
                  value={newSkillName}
                  onChange={(e) => setNewSkillName(e.target.value)}
                  placeholder="e.g. GraphQL"
                  className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block font-mono-tech text-[10px] uppercase mb-1">Level (Optional)</label>
                <input
                  type="text"
                  value={newSkillLevel}
                  onChange={(e) => setNewSkillLevel(e.target.value)}
                  placeholder="Intermediate / Advanced"
                  className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-xs"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-[#1E3BB8] px-4 py-2.5 text-xs font-semibold text-white cursor-pointer"
              >
                + Add Skill
              </button>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat} className="rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8] p-5">
                  <h2 className="font-editorial text-xl mb-3">{cat}</h2>
                  <div className="flex flex-wrap gap-2">
                    {skills
                      .filter((s) => s.category === cat)
                      .map((skill) => (
                        <span
                          key={skill.id}
                          className="inline-flex items-center gap-2 rounded-full border border-[#DFD8C8] bg-[#FAF8F3] px-3 py-1 text-xs"
                        >
                          <span>{skill.name}</span>
                          {skill.level_label && (
                            <span className="text-[10px] text-[#1E3BB8]">({skill.level_label})</span>
                          )}
                          <button
                            type="button"
                            onClick={() => void deleteSkill(skill.id)}
                            className="text-[#868279] hover:text-red-700 cursor-pointer"
                            aria-label={`Remove ${skill.name}`}
                          >
                            ×
                          </button>
                        </span>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: SERVICES */}
        {activeTab === 'services' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-editorial text-3xl sm:text-4xl text-[#171719]">Services</h1>
                <p className="text-sm text-[#55524C] mt-1">
                  Manage software development services and complementary digital marketing services.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setEditingService({
                    id: `local-${Date.now()}`,
                    service_group: 'software_development',
                    title: '',
                    description: '',
                    deliverables: ['Custom scope'],
                    quotation_note: 'Custom quotation based on project requirements',
                    is_active: true,
                    sort_order: services.length + 1,
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1E3BB8] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Service</span>
              </button>
            </div>

            {editingService && (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  await upsertService(editingService);
                  setEditingService(null);
                  showMessage('Service saved!');
                }}
                className="rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8] p-6 space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase mb-1">Service Title</label>
                    <input
                      type="text"
                      required
                      value={editingService.title}
                      onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                      className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase mb-1">Category Group</label>
                    <select
                      value={editingService.service_group}
                      onChange={(e) =>
                        setEditingService({
                          ...editingService,
                          service_group: e.target.value as ServiceItem['service_group'],
                        })
                      }
                      className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm"
                    >
                      <option value="software_development">Software Development</option>
                      <option value="digital_marketing">Digital Marketing / SEO</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block font-mono-tech text-[10px] uppercase mb-1">Description</label>
                  <textarea
                    rows={2}
                    required
                    value={editingService.description}
                    onChange={(e) =>
                      setEditingService({ ...editingService, description: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingService(null)}
                    className="px-4 py-2 text-xs text-[#6E6A61] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-full bg-[#1E3BB8] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
                  >
                    Save Service
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((srv) => (
                <div
                  key={srv.id}
                  className="rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8] p-4 flex items-start justify-between gap-3"
                >
                  <div>
                    <span className="font-mono-tech text-[9.5px] uppercase text-[#1E3BB8]">
                      {srv.service_group === 'software_development' ? 'Software' : 'Digital Marketing'}
                    </span>
                    <h3 className="font-semibold text-sm mt-0.5">{srv.title}</h3>
                    <p className="text-xs text-[#55524C] mt-1">{srv.description}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => setEditingService(srv)}
                      className="text-xs text-[#1E3BB8] hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => void deleteService(srv.id)}
                      className="text-xs text-red-700 hover:underline cursor-pointer ml-2"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: EXPERIENCE */}
        {activeTab === 'experience' && (
          <div className="space-y-6">
            <h1 className="font-editorial text-3xl sm:text-4xl text-[#171719]">Work Experience</h1>
            {experiences.map((exp: ExperienceItem) => (
              <div key={exp.id} className="rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8] p-6 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => void upsertExperience({ ...exp, company: e.target.value })}
                    className="rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm font-semibold"
                  />
                  <input
                    type="text"
                    value={exp.position}
                    onChange={(e) => void upsertExperience({ ...exp, position: e.target.value })}
                    className="rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={exp.period_label}
                    onChange={(e) => void upsertExperience({ ...exp, period_label: e.target.value })}
                    className="rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm"
                  />
                </div>
                <textarea
                  rows={3}
                  value={exp.responsibilities.join('\n')}
                  onChange={(e) =>
                    void upsertExperience({
                      ...exp,
                      responsibilities: e.target.value.split('\n').filter(Boolean),
                    })
                  }
                  className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-xs"
                />
                <div className="flex justify-between items-center text-xs text-[#7A756C]">
                  <span>Auto-saves on edit</span>
                  <button
                    type="button"
                    onClick={() => void deleteExperience(exp.id)}
                    className="text-red-700 hover:underline cursor-pointer"
                  >
                    Remove Entry
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 7: EDUCATION */}
        {activeTab === 'education' && (
          <div className="space-y-6">
            <h1 className="font-editorial text-3xl sm:text-4xl text-[#171719]">
              Education &amp; Qualifications
            </h1>
            {education.map((edu: EducationItem) => (
              <div key={edu.id} className="rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8] p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase mb-1">Institution</label>
                    <input
                      type="text"
                      value={edu.institution}
                      onChange={(e) => void upsertEducation({ ...edu, institution: e.target.value })}
                      className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase mb-1">Qualification</label>
                    <input
                      type="text"
                      value={edu.qualification}
                      onChange={(e) => void upsertEducation({ ...edu, qualification: e.target.value })}
                      className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase mb-1">Grade</label>
                    <input
                      type="text"
                      value={edu.grade || ''}
                      onChange={(e) => void upsertEducation({ ...edu, grade: e.target.value })}
                      className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase mb-1">CGPA</label>
                    <input
                      type="text"
                      value={edu.cgpa || ''}
                      onChange={(e) => void upsertEducation({ ...edu, cgpa: e.target.value })}
                      className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase mb-1">Certificate PDF URL</label>
                    <input
                      type="text"
                      value={edu.certificate_url || ''}
                      onChange={(e) => void upsertEducation({ ...edu, certificate_url: e.target.value || null })}
                      className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm"
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    showMessage('Education details saved!');
                  }}
                  className="rounded-full bg-[#1E3BB8] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  Confirm Changes
                </button>
                <button
                  type="button"
                  onClick={() => void deleteEducation(edu.id)}
                  className="ml-4 text-xs text-red-700 hover:underline cursor-pointer"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}

        {/* TAB 8: CERTIFICATES */}
        {activeTab === 'certificates' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="font-editorial text-3xl sm:text-4xl text-[#171719]">
                  Certificates
                </h1>
                <p className="mt-2 max-w-2xl text-sm text-[#68645C]">
                  Add professional certificates, upload their PDF files, and update the details shown in the Education section.
                </p>
              </div>
              <button
                type="button"
                onClick={() => void addCertificate()}
                className="inline-flex items-center gap-2 rounded-full bg-[#1E3BB8] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white"
              >
                <Plus className="h-4 w-4" />
                Add Certificate
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5">
              {education
                .filter((item) => item.certificate_url || item.short_name === 'CERTIFICATION')
                .sort((a, b) => a.sort_order - b.sort_order)
                .map((item) => (
                  <div key={item.id} className="rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8] p-5 sm:p-6">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block font-mono-tech text-[10px] uppercase mb-1">Issuing Organization</label>
                        <input
                          type="text"
                          value={item.institution}
                          onChange={(e) => void upsertEducation({ ...item, institution: e.target.value })}
                          className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block font-mono-tech text-[10px] uppercase mb-1">Certificate Name</label>
                        <input
                          type="text"
                          value={item.qualification}
                          onChange={(e) => void upsertEducation({ ...item, qualification: e.target.value })}
                          className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block font-mono-tech text-[10px] uppercase mb-1">Completion Year</label>
                        <input
                          type="text"
                          value={item.completion_year}
                          onChange={(e) => void upsertEducation({ ...item, completion_year: e.target.value })}
                          className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block font-mono-tech text-[10px] uppercase mb-1">Certificate PDF</label>
                        <label className="flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#CFC7B6] px-3 py-2 text-xs font-semibold text-[#1E3BB8] hover:border-[#1E3BB8]">
                          <Upload className="h-4 w-4" />
                          <span>{uploading ? 'Uploading...' : 'Upload PDF (max 5 MB)'}</span>
                          <input
                            type="file"
                            accept="application/pdf,.pdf"
                            disabled={uploading}
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) void handleCertificateUpload(item.id, file);
                            }}
                          />
                        </label>
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block font-mono-tech text-[10px] uppercase mb-1">Notes</label>
                        <textarea
                          value={item.notes || ''}
                          onChange={(e) => void upsertEducation({ ...item, notes: e.target.value })}
                          rows={3}
                          className="w-full resize-y rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] px-3 py-2 text-sm"
                        />
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      {item.certificate_url && (
                        <a
                          href={item.certificate_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs font-semibold text-[#1E3BB8] hover:underline"
                        >
                          <FileText className="h-4 w-4" />
                          Preview Certificate
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => void deleteEducation(item.id)}
                        className="ml-auto inline-flex items-center gap-2 text-xs font-semibold text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                        Remove Certificate
                      </button>
                    </div>
                  </div>
                ))}

              {education.filter((item) => item.certificate_url || item.short_name === 'CERTIFICATION').length === 0 && (
                <div className="rounded-2xl border border-dashed border-[#CFC7B6] bg-[#FCFBF8] p-8 text-center text-sm text-[#68645C]">
                  No certificate entries yet. Use “Add Certificate” to create one.
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 9: PRIVACY-FIRST ANALYTICS */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div>
              <h1 className="font-editorial text-3xl sm:text-4xl text-[#171719]">
                Visitor Analytics
              </h1>
              <p className="text-sm text-[#55524C] mt-1">
                Lightweight, cookie-free anonymous session counts. Respects Do-Not-Track and stores
                zero personal visitor PII.
              </p>
            </div>

            {loadingAnalytics ? (
              <Loader2 className="w-5 h-5 animate-spin text-[#1E3BB8]" />
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8] p-6">
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#868279]">
                      Unique Visitor Sessions
                    </p>
                    <p className="mt-2 font-editorial text-5xl text-[#1E3BB8]">
                      {analyticsSummary.uniqueSessions}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8] p-6">
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#868279]">
                      Total Page Views
                    </p>
                    <p className="mt-2 font-editorial text-5xl text-[#171719]">
                      {analyticsSummary.totalPageViews}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8] p-6">
                    <h2 className="font-editorial text-2xl mb-4">Popular Pages</h2>
                    {analyticsSummary.popularPages.length === 0 ? (
                      <p className="text-xs text-[#7A756C]">No page views recorded yet.</p>
                    ) : (
                      <ul className="space-y-3">
                        {analyticsSummary.popularPages.map(([path, count]) => (
                          <li key={path} className="flex items-center justify-between text-sm">
                            <span className="font-mono-tech text-xs text-[#171719]">{path}</span>
                            <span className="rounded-full bg-[#F2EEE5] px-3 py-0.5 font-mono-tech text-xs font-semibold text-[#1E3BB8]">
                              {count} views
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8] p-6">
                    <h2 className="font-editorial text-2xl mb-4">Recent Daily Traffic Trend</h2>
                    {analyticsSummary.dailyTrends.length === 0 ? (
                      <p className="text-xs text-[#7A756C]">Traffic trend will populate as visits arrive.</p>
                    ) : (
                      <div className="space-y-2.5">
                        {analyticsSummary.dailyTrends.map(([day, count]) => (
                          <div key={day} className="flex items-center gap-3 text-xs">
                            <span className="font-mono-tech w-24 text-[#6E6A61]">{day}</span>
                            <div className="flex-1 h-2.5 rounded-full bg-[#EFEAE0] overflow-hidden">
                              <div
                                className="h-full bg-[#1E3BB8] rounded-full"
                                style={{
                                  width: `${Math.min(
                                    100,
                                    Math.max(12, (count / Math.max(1, analyticsSummary.totalPageViews)) * 100)
                                  )}%`,
                                }}
                              />
                            </div>
                            <span className="font-mono-tech w-8 text-right font-semibold">{count}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* TAB 9: SETTINGS & REPLACEABLE CV */}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            <div>
              <h1 className="font-editorial text-3xl sm:text-4xl text-[#171719]">
                Settings, Replaceable CV &amp; Security
              </h1>
              <p className="text-sm text-[#55524C] mt-1">
                Replace your downloadable CV PDF, update portrait or contact details, and verify
                authorization settings.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8] p-6 space-y-4">
              <h2 className="font-editorial text-2xl">Replaceable Downloadable CV (PDF)</h2>
              <p className="text-xs text-[#55524C]">
                Active CV URL: <code className="font-mono-tech">{profileDraft.cvUrl}</code>
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex items-center gap-2 rounded-full bg-[#1E3BB8] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{uploading ? 'Uploading PDF...' : 'Upload Updated CV PDF'}</span>
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={handleCvUpload}
                    className="hidden"
                  />
                </label>
                <a
                  href={profileDraft.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[#171719] px-4 py-2 text-xs font-semibold"
                >
                  Preview Current CV ↗
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E4DFD3] bg-[#FCFBF8] p-6 space-y-2 text-xs text-[#4C4943]">
              <h2 className="font-editorial text-2xl text-[#171719]">Security &amp; Infrastructure Summary</h2>
              <p>
                • <strong>Authorized Admin Allowlist:</strong> {AUTHORIZED_ADMIN_EMAIL}
              </p>
              <p>
                • <strong>Contact Enquiries:</strong> Delivered via Edge Function email relay only — never stored in PostgreSQL.
              </p>
              <p>
                • <strong>Row Level Security (RLS):</strong> Enabled across all tables (`projects`, `project_images`, `site_content`, `skills`, `services`, `experiences`, `education`, `analytics_events`, `admin_users`).
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
