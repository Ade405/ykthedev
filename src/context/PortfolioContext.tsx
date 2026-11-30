import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_ABOUT,
  DEFAULT_EDUCATION,
  DEFAULT_EXPERIENCES,
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  DEFAULT_SKILLS,
} from '../data/defaultPortfolioData';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type {
  AboutContent,
  EducationItem,
  ExperienceItem,
  PortfolioState,
  ProfileContent,
  ProjectItem,
  ServiceItem,
  SkillItem,
} from '../types/portfolio';

const LOCAL_OVERRIDE_KEY = 'aa_portfolio_cms_cache_v1';

interface LocalOverrides {
  profile?: ProfileContent;
  about?: AboutContent;
  projects?: ProjectItem[];
  skills?: SkillItem[];
  services?: ServiceItem[];
  experiences?: ExperienceItem[];
  education?: EducationItem[];
}

function readLocalOverrides(): LocalOverrides {
  try {
    const raw = localStorage.getItem(LOCAL_OVERRIDE_KEY);
    return raw ? (JSON.parse(raw) as LocalOverrides) : {};
  } catch {
    return {};
  }
}

function writeLocalOverrides(next: LocalOverrides): void {
  try {
    localStorage.setItem(LOCAL_OVERRIDE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
}

interface PortfolioContextValue extends PortfolioState {
  loading: boolean;
  refreshPortfolio: () => Promise<void>;
  saveProfile: (profile: ProfileContent) => Promise<{ persistedToDb: boolean; error?: string }>;
  saveAbout: (about: AboutContent) => Promise<{ persistedToDb: boolean; error?: string }>;
  upsertProject: (project: ProjectItem) => Promise<{ persistedToDb: boolean; error?: string }>;
  deleteProject: (projectId: string) => Promise<{ persistedToDb: boolean; error?: string }>;
  upsertSkill: (skill: SkillItem) => Promise<{ persistedToDb: boolean; error?: string }>;
  deleteSkill: (skillId: string) => Promise<{ persistedToDb: boolean; error?: string }>;
  upsertService: (service: ServiceItem) => Promise<{ persistedToDb: boolean; error?: string }>;
  deleteService: (serviceId: string) => Promise<{ persistedToDb: boolean; error?: string }>;
  upsertExperience: (exp: ExperienceItem) => Promise<{ persistedToDb: boolean; error?: string }>;
  deleteExperience: (expId: string) => Promise<{ persistedToDb: boolean; error?: string }>;
  upsertEducation: (edu: EducationItem) => Promise<{ persistedToDb: boolean; error?: string }>;
  deleteEducation: (eduId: string) => Promise<{ persistedToDb: boolean; error?: string }>;
  uploadAssetFile: (file: File, folder: string) => Promise<{ url: string; error?: string }>;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initialOverrides = useMemo(() => readLocalOverrides(), []);

  const [profile, setProfile] = useState<ProfileContent>(initialOverrides.profile || DEFAULT_PROFILE);
  const [about, setAbout] = useState<AboutContent>(initialOverrides.about || DEFAULT_ABOUT);
  const [projects, setProjects] = useState<ProjectItem[]>(initialOverrides.projects || DEFAULT_PROJECTS);
  const [skills, setSkills] = useState<SkillItem[]>(initialOverrides.skills || DEFAULT_SKILLS);
  const [services, setServices] = useState<ServiceItem[]>(initialOverrides.services || DEFAULT_SERVICES);
  const [experiences, setExperiences] = useState<ExperienceItem[]>(initialOverrides.experiences || DEFAULT_EXPERIENCES);
  const [education, setEducation] = useState<EducationItem[]>(initialOverrides.education || DEFAULT_EDUCATION);
  const [schemaReady, setSchemaReady] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);

  const refreshPortfolio = useCallback(async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    try {
      const [
        contentRes,
        projectsRes,
        projectImagesRes,
        skillsRes,
        servicesRes,
        experiencesRes,
        educationRes,
      ] = await Promise.all([
        supabase.from('site_content').select('*'),
        supabase.from('projects').select('*').order('sort_order', { ascending: true }),
        supabase.from('project_images').select('*').order('sort_order', { ascending: true }),
        supabase.from('skills').select('*').order('sort_order', { ascending: true }),
        supabase.from('services').select('*').order('sort_order', { ascending: true }),
        supabase.from('experiences').select('*').order('sort_order', { ascending: true }),
        supabase.from('education').select('*').order('sort_order', { ascending: true }),
      ]);

      // Check if schema exists in Supabase
      if (projectsRes.error && projectsRes.error.code === 'PGRST205') {
        setSchemaReady(false);
        setLoading(false);
        return;
      }

      if (!projectsRes.error) {
        setSchemaReady(true);
      }

      if (contentRes.data && contentRes.data.length > 0) {
        for (const row of contentRes.data) {
          if (row.key === 'profile' && row.value) {
            setProfile({ ...DEFAULT_PROFILE, ...(row.value as Partial<ProfileContent>) });
          }
          if (row.key === 'about' && row.value) {
            setAbout({ ...DEFAULT_ABOUT, ...(row.value as Partial<AboutContent>) });
          }
        }
      }

      if (projectsRes.data && projectsRes.data.length > 0) {
        const imgs = projectImagesRes.data || [];
        const mapped: ProjectItem[] = projectsRes.data.map((p) => ({
          ...(p as ProjectItem),
          features: Array.isArray(p.features) ? p.features : [],
          contributions: Array.isArray(p.contributions) ? p.contributions : [],
          technologies: Array.isArray(p.technologies) ? p.technologies : [],
          technical_details: Array.isArray(p.technical_details) ? p.technical_details : [],
          images: imgs.filter((im) => im.project_id === p.id),
        }));
        setProjects(mapped);
      }

      if (skillsRes.data && skillsRes.data.length > 0) {
        setSkills(skillsRes.data as SkillItem[]);
      }

      if (servicesRes.data && servicesRes.data.length > 0) {
        setServices(servicesRes.data as ServiceItem[]);
      }

      if (experiencesRes.data && experiencesRes.data.length > 0) {
        setExperiences(experiencesRes.data as ExperienceItem[]);
      }

      if (educationRes.data && educationRes.data.length > 0) {
        setEducation(educationRes.data as EducationItem[]);
      }
    } catch {
      // Keep clean default/local state if offline
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshPortfolio();
  }, [refreshPortfolio]);

  const saveProfile = useCallback(async (nextProfile: ProfileContent) => {
    setProfile(nextProfile);
    const current = readLocalOverrides();
    writeLocalOverrides({ ...current, profile: nextProfile });

    if (supabase && schemaReady) {
      const { error } = await supabase.from('site_content').upsert({
        key: 'profile',
        section: 'identity',
        value: nextProfile,
      });
      if (error) return { persistedToDb: false, error: error.message };
      return { persistedToDb: true };
    }
    return { persistedToDb: false };
  }, [schemaReady]);

  const saveAbout = useCallback(async (nextAbout: AboutContent) => {
    setAbout(nextAbout);
    const current = readLocalOverrides();
    writeLocalOverrides({ ...current, about: nextAbout });

    if (supabase && schemaReady) {
      const { error } = await supabase.from('site_content').upsert({
        key: 'about',
        section: 'about',
        value: nextAbout,
      });
      if (error) return { persistedToDb: false, error: error.message };
      return { persistedToDb: true };
    }
    return { persistedToDb: false };
  }, [schemaReady]);

  const upsertProject = useCallback(
    async (project: ProjectItem) => {
      const isExisting = projects.some((p) => p.id === project.id);
      const nextList = isExisting
        ? projects.map((p) => (p.id === project.id ? project : p))
        : [...projects, project].sort((a, b) => a.sort_order - b.sort_order);

      setProjects(nextList);
      writeLocalOverrides({ ...readLocalOverrides(), projects: nextList });

      if (supabase && schemaReady) {
        const { images: _omitImages, ...dbRow } = project;
        const payload = dbRow.id.startsWith('proj-') || dbRow.id.startsWith('local-')
          ? { ...dbRow, id: crypto.randomUUID() }
          : dbRow;

        const { error } = await supabase.from('projects').upsert(payload, { onConflict: 'slug' });
        if (error) return { persistedToDb: false, error: error.message };
        await refreshPortfolio();
        return { persistedToDb: true };
      }
      return { persistedToDb: false };
    },
    [projects, refreshPortfolio, schemaReady]
  );

  const deleteProject = useCallback(
    async (projectId: string) => {
      const nextList = projects.filter((p) => p.id !== projectId);
      setProjects(nextList);
      writeLocalOverrides({ ...readLocalOverrides(), projects: nextList });

      if (supabase && schemaReady && !projectId.startsWith('proj-') && !projectId.startsWith('local-')) {
        const { error } = await supabase.from('projects').delete().eq('id', projectId);
        if (error) return { persistedToDb: false, error: error.message };
        return { persistedToDb: true };
      }
      return { persistedToDb: false };
    },
    [projects, schemaReady]
  );

  const upsertSkill = useCallback(
    async (skill: SkillItem) => {
      const exists = skills.some((s) => s.id === skill.id);
      const nextList = exists ? skills.map((s) => (s.id === skill.id ? skill : s)) : [...skills, skill];
      setSkills(nextList);
      writeLocalOverrides({ ...readLocalOverrides(), skills: nextList });

      if (supabase && schemaReady) {
        const payload = skill.id.startsWith('sk-') || skill.id.startsWith('local-')
          ? { ...skill, id: crypto.randomUUID() }
          : skill;
        const { error } = await supabase.from('skills').upsert(payload);
        if (error) return { persistedToDb: false, error: error.message };
        await refreshPortfolio();
        return { persistedToDb: true };
      }
      return { persistedToDb: false };
    },
    [refreshPortfolio, schemaReady, skills]
  );

  const deleteSkill = useCallback(
    async (skillId: string) => {
      const nextList = skills.filter((s) => s.id !== skillId);
      setSkills(nextList);
      writeLocalOverrides({ ...readLocalOverrides(), skills: nextList });

      if (supabase && schemaReady && !skillId.startsWith('sk-') && !skillId.startsWith('local-')) {
        const { error } = await supabase.from('skills').delete().eq('id', skillId);
        if (error) return { persistedToDb: false, error: error.message };
        return { persistedToDb: true };
      }
      return { persistedToDb: false };
    },
    [schemaReady, skills]
  );

  const upsertService = useCallback(
    async (service: ServiceItem) => {
      const exists = services.some((s) => s.id === service.id);
      const nextList = exists ? services.map((s) => (s.id === service.id ? service : s)) : [...services, service];
      setServices(nextList);
      writeLocalOverrides({ ...readLocalOverrides(), services: nextList });

      if (supabase && schemaReady) {
        const payload = service.id.startsWith('srv-') || service.id.startsWith('local-')
          ? { ...service, id: crypto.randomUUID() }
          : service;
        const { error } = await supabase.from('services').upsert(payload);
        if (error) return { persistedToDb: false, error: error.message };
        await refreshPortfolio();
        return { persistedToDb: true };
      }
      return { persistedToDb: false };
    },
    [refreshPortfolio, schemaReady, services]
  );

  const deleteService = useCallback(
    async (serviceId: string) => {
      const nextList = services.filter((s) => s.id !== serviceId);
      setServices(nextList);
      writeLocalOverrides({ ...readLocalOverrides(), services: nextList });

      if (supabase && schemaReady && !serviceId.startsWith('srv-') && !serviceId.startsWith('local-')) {
        const { error } = await supabase.from('services').delete().eq('id', serviceId);
        if (error) return { persistedToDb: false, error: error.message };
        return { persistedToDb: true };
      }
      return { persistedToDb: false };
    },
    [schemaReady, services]
  );

  const upsertExperience = useCallback(
    async (exp: ExperienceItem) => {
      const exists = experiences.some((e) => e.id === exp.id);
      const nextList = exists ? experiences.map((e) => (e.id === exp.id ? exp : e)) : [...experiences, exp];
      setExperiences(nextList);
      writeLocalOverrides({ ...readLocalOverrides(), experiences: nextList });

      if (supabase && schemaReady) {
        const payload = exp.id.startsWith('exp-') || exp.id.startsWith('local-')
          ? { ...exp, id: crypto.randomUUID() }
          : exp;
        const { error } = await supabase.from('experiences').upsert(payload);
        if (error) return { persistedToDb: false, error: error.message };
        await refreshPortfolio();
        return { persistedToDb: true };
      }
      return { persistedToDb: false };
    },
    [experiences, refreshPortfolio, schemaReady]
  );

  const deleteExperience = useCallback(
    async (expId: string) => {
      const nextList = experiences.filter((e) => e.id !== expId);
      setExperiences(nextList);
      writeLocalOverrides({ ...readLocalOverrides(), experiences: nextList });

      if (supabase && schemaReady && !expId.startsWith('exp-') && !expId.startsWith('local-')) {
        const { error } = await supabase.from('experiences').delete().eq('id', expId);
        if (error) return { persistedToDb: false, error: error.message };
        return { persistedToDb: true };
      }
      return { persistedToDb: false };
    },
    [experiences, schemaReady]
  );

  const upsertEducation = useCallback(
    async (edu: EducationItem) => {
      const exists = education.some((e) => e.id === edu.id);
      const nextList = exists ? education.map((e) => (e.id === edu.id ? edu : e)) : [...education, edu];
      setEducation(nextList);
      writeLocalOverrides({ ...readLocalOverrides(), education: nextList });

      if (supabase && schemaReady) {
        const payload = edu.id.startsWith('edu-') || edu.id.startsWith('local-')
          ? { ...edu, id: crypto.randomUUID() }
          : edu;
        const { error } = await supabase.from('education').upsert(payload);
        if (error) return { persistedToDb: false, error: error.message };
        await refreshPortfolio();
        return { persistedToDb: true };
      }
      return { persistedToDb: false };
    },
    [education, refreshPortfolio, schemaReady]
  );

  const deleteEducation = useCallback(
    async (eduId: string) => {
      const nextList = education.filter((e) => e.id !== eduId);
      setEducation(nextList);
      writeLocalOverrides({ ...readLocalOverrides(), education: nextList });

      if (supabase && schemaReady && !eduId.startsWith('edu-') && !eduId.startsWith('local-')) {
        const { error } = await supabase.from('education').delete().eq('id', eduId);
        if (error) return { persistedToDb: false, error: error.message };
        return { persistedToDb: true };
      }
      return { persistedToDb: false };
    },
    [education, schemaReady]
  );

  const uploadAssetFile = useCallback(async (file: File, folder: string): Promise<{ url: string; error?: string }> => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml', 'application/pdf'];
    if (!allowedTypes.includes(file.type)) {
      return { url: '', error: 'Unsupported file type. Allowed: JPG, PNG, WebP, SVG, or PDF.' };
    }
    if (file.size > 5 * 1024 * 1024) {
      return { url: '', error: 'File exceeds the 5 MB upload limit.' };
    }

    if (supabase) {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
      const path = `${folder}/${Date.now()}_${safeName}`;
      const { error: uploadError } = await supabase.storage
        .from('portfolio-assets')
        .upload(path, file, { cacheControl: '3600', upsert: false });

      if (!uploadError) {
        const { data } = supabase.storage.from('portfolio-assets').getPublicUrl(path);
        return { url: data.publicUrl };
      }

      // If Storage bucket migration hasn't been executed yet, convert small image/PDF to Data URL for immediate preview testing
      if (file.size <= 1.5 * 1024 * 1024) {
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () =>
            resolve({
              url: String(reader.result || ''),
              error: `Uploaded locally for preview (run 001_initial_schema.sql in Supabase to enable cloud bucket: ${uploadError.message})`,
            });
          reader.onerror = () => resolve({ url: '', error: uploadError.message });
          reader.readAsDataURL(file);
        });
      }

      return { url: '', error: uploadError.message };
    }

    return { url: '', error: 'Supabase client is not configured.' };
  }, []);

  const value = useMemo<PortfolioContextValue>(
    () => ({
      profile,
      about,
      projects,
      skills,
      services,
      experiences,
      education,
      dbConnected: isSupabaseConfigured,
      schemaReady,
      loading,
      refreshPortfolio,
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
    }),
    [
      about,
      deleteEducation,
      deleteExperience,
      deleteProject,
      deleteService,
      deleteSkill,
      education,
      experiences,
      loading,
      profile,
      projects,
      refreshPortfolio,
      saveAbout,
      saveProfile,
      schemaReady,
      services,
      skills,
      uploadAssetFile,
      upsertEducation,
      upsertExperience,
      upsertProject,
      upsertService,
      upsertSkill,
    ]
  );

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
};

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used inside PortfolioProvider');
  }
  return ctx;
}
