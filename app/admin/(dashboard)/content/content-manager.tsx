"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  createServiceAction,
  updateServiceAction,
  deleteServiceAction,
  createSkillAction,
  deleteSkillAction,
  createExperienceAction,
  deleteExperienceAction,
  createTestimonialAction,
  deleteTestimonialAction,
} from "@/lib/actions/admin";
import { toast } from "sonner";
import { Loader2, Pencil } from "lucide-react";

type Service = {
  id: string;
  slug: string;
  title: string;
  description: string;
  icon: string;
  badge: string | null;
  price: string | null;
  features: string[];
  order: number;
  visible: boolean;
};

type Skill = {
  id: string;
  category: string;
  name: string;
  level: number | null;
  icon: string | null;
  order: number;
  visible: boolean;
};

type Experience = {
  id: string;
  role: string;
  company: string;
  location: string | null;
  period: string;
  description: string;
  achievements: string[];
  skills: string[];
  order: number;
  visible: boolean;
};

type Testimonial = {
  id: string;
  clientName: string;
  clientRole: string;
  company: string;
  content: string;
  avatarUrl: string | null;
  rating: number;
  order: number;
  visible: boolean;
};

interface ContentManagerProps {
  services: Service[];
  skills: Skill[];
  experiences: Experience[];
  testimonials: Testimonial[];
}

export function ContentManager({
  services,
  skills,
  experiences,
  testimonials,
}: ContentManagerProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<
    "services" | "skills" | "experience" | "testimonials"
  >("services");
  const [loading, setLoading] = useState(false);

  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [serviceForm, setServiceForm] = useState({
    title: "",
    description: "",
    icon: "Rocket",
    badge: "",
    price: "",
    features: "",
  });

  const [skillForm, setSkillForm] = useState({
    name: "",
    category: "Frontend",
    level: "92",
  });

  const [expForm, setExpForm] = useState({
    role: "",
    company: "",
    location: "Remote",
    period: "2025 — Present",
    description: "",
    achievements: "",
    skills: "Next.js, TypeScript, PostgreSQL",
  });

  const [testForm, setTestForm] = useState({
    clientName: "",
    clientRole: "Founder & CTO",
    company: "",
    content: "",
    rating: "5",
  });

  function resetServiceForm() {
    setEditingServiceId(null);
    setServiceForm({
      title: "",
      description: "",
      icon: "Rocket",
      badge: "",
      price: "",
      features: "",
    });
  }

  function startEditService(s: Service) {
    setEditingServiceId(s.id);
    setServiceForm({
      title: s.title,
      description: s.description,
      icon: s.icon || "Rocket",
      badge: s.badge || "",
      price: s.price || "",
      features: s.features.join(", "),
    });
  }

  async function handleSaveService(e: React.FormEvent) {
    e.preventDefault();
    if (!serviceForm.title || !serviceForm.description) {
      toast.error("Title and description are required.");
      return;
    }
    setLoading(true);
    const payload = {
      title: serviceForm.title,
      description: serviceForm.description,
      icon: serviceForm.icon || "Zap",
      badge: serviceForm.badge.trim() || null,
      price: serviceForm.price.trim() || null,
      features: serviceForm.features
        .split(",")
        .map((f) => f.trim())
        .filter(Boolean),
    };
    try {
      if (editingServiceId) {
        await updateServiceAction(editingServiceId, payload);
        toast.success("Service updated & revalidated");
      } else {
        await createServiceAction(payload);
        toast.success("Service added & revalidated");
      }
      resetServiceForm();
      router.refresh();
    } catch {
      toast.error(editingServiceId ? "Failed to update service" : "Failed to add service");
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteService(id: string) {
    if (!confirm("Delete this service?")) return;
    try {
      await deleteServiceAction(id);
      toast.success("Removed & revalidated homepage");
      router.refresh();
    } catch {
      toast.error("Failed to delete service");
    }
  }

  async function handleAddSkill(e: React.FormEvent) {
    e.preventDefault();
    if (!skillForm.name) {
      toast.error("Skill name is required.");
      return;
    }
    setLoading(true);
    try {
      await createSkillAction({
        name: skillForm.name,
        category: skillForm.category,
        level: parseInt(skillForm.level, 10) || 90,
      });
      toast.success(`Added ${skillForm.name} to stack matrix`);
      setSkillForm({ ...skillForm, name: "" });
      router.refresh();
    } catch {
      toast.error("Failed to add skill");
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteSkill(id: string) {
    try {
      await deleteSkillAction(id);
      toast.success("Removed & revalidated homepage");
      router.refresh();
    } catch {
      toast.error("Failed to delete skill");
    }
  }

  async function handleAddExperience(e: React.FormEvent) {
    e.preventDefault();
    if (!expForm.role || !expForm.company || !expForm.description) {
      toast.error("Role, company, and description are required.");
      return;
    }
    setLoading(true);
    try {
      await createExperienceAction({
        role: expForm.role,
        company: expForm.company,
        location: expForm.location,
        period: expForm.period,
        description: expForm.description,
        achievements: expForm.achievements
          .split(",")
          .map((a) => a.trim())
          .filter(Boolean),
        skills: expForm.skills
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      });
      toast.success("Experience added & revalidated");
      setExpForm({
        role: "",
        company: "",
        location: "Remote",
        period: "2025 — Present",
        description: "",
        achievements: "",
        skills: "",
      });
      router.refresh();
    } catch {
      toast.error("Failed to add experience");
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteExperience(id: string) {
    if (!confirm("Delete this experience?")) return;
    try {
      await deleteExperienceAction(id);
      toast.success("Removed & revalidated homepage");
      router.refresh();
    } catch {
      toast.error("Failed to delete experience");
    }
  }

  async function handleAddTestimonial(e: React.FormEvent) {
    e.preventDefault();
    if (!testForm.clientName || !testForm.content) {
      toast.error("Client name and content are required.");
      return;
    }
    setLoading(true);
    try {
      await createTestimonialAction({
        clientName: testForm.clientName,
        clientRole: testForm.clientRole,
        company: testForm.company,
        content: testForm.content,
        rating: parseInt(testForm.rating, 10) || 5,
      });
      toast.success("Testimonial added & revalidated");
      setTestForm({
        clientName: "",
        clientRole: "Founder & CTO",
        company: "",
        content: "",
        rating: "5",
      });
      router.refresh();
    } catch {
      toast.error("Failed to add testimonial");
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteTestimonial(id: string) {
    if (!confirm("Delete this testimonial?")) return;
    try {
      await deleteTestimonialAction(id);
      toast.success("Removed & revalidated homepage");
      router.refresh();
    } catch {
      toast.error("Failed to delete testimonial");
    }
  }

  const inputCls =
    "w-full px-3 py-2 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-primary";

  return (
    <div className="space-y-5">
      {/* 4-Button Tab Bar */}
      <div className="grid grid-cols-4 gap-1.5 p-1 rounded-xl bento-card max-w-xl">
        {[
          { key: "services" as const, label: `Services (${services.length})` },
          { key: "skills" as const, label: `Skills (${skills.length})` },
          { key: "experience" as const, label: `Career (${experiences.length})` },
          { key: "testimonials" as const, label: `Quotes (${testimonials.length})` },
        ].map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setActiveTab(t.key)}
            className={`py-2 px-2 rounded-lg text-[11px] font-semibold transition ${activeTab === t.key
              ? "bg-primary text-primary-foreground shadow-xs"
              : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
              }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* 1. SERVICES */}
      {activeTab === "services" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 space-y-2.5">
            {services.map((s, idx) => (
              <div
                key={s.id}
                className="p-4 rounded-2xl bento-card flex items-start justify-between gap-3"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-white">
                      0{idx + 1} · {s.title}
                    </span>
                    {s.price && (
                      <span className="font-mono text-xs font-bold text-primary">
                        {s.price}
                      </span>
                    )}
                    {s.badge && (
                      <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary font-mono text-[10px] font-semibold">
                        {s.badge}
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                    {s.description}
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {s.features.map((f, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-white/[0.06] font-mono text-[10px] text-zinc-600 dark:text-zinc-300"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => startEditService(s)}
                    title="Edit package"
                    className="text-xs text-zinc-500 hover:text-primary px-2 py-1 rounded-lg hover:bg-primary/10 transition"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteService(s.id)}
                    title="Delete package"
                    className="text-xs text-rose-500 px-2 py-1 rounded-lg hover:bg-rose-500/10 transition"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bento-card h-fit space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-bold text-zinc-900 dark:text-white">
                {editingServiceId ? "Edit Service Package" : "Add Service Package"}
              </h2>
              {editingServiceId && (
                <button
                  type="button"
                  onClick={resetServiceForm}
                  className="text-[11px] text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                >
                  Cancel
                </button>
              )}
            </div>
            <form onSubmit={handleSaveService} className="space-y-3">
              <div>
                <label className="block text-[11px] font-medium mb-1">
                  Title
                </label>
                <input
                  value={serviceForm.title}
                  onChange={(e) =>
                    setServiceForm({ ...serviceForm, title: e.target.value })
                  }
                  placeholder="e.g. SEO Growth Pro"
                  required
                  className={inputCls}
                />
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-medium mb-1">
                    Price
                  </label>
                  <input
                    value={serviceForm.price}
                    onChange={(e) =>
                      setServiceForm({ ...serviceForm, price: e.target.value })
                    }
                    placeholder="e.g. ₹14,999"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium mb-1">
                    Badge
                  </label>
                  <input
                    value={serviceForm.badge}
                    onChange={(e) =>
                      setServiceForm({ ...serviceForm, badge: e.target.value })
                    }
                    placeholder="e.g. Most Popular"
                    className={inputCls}
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-medium mb-1">
                  Icon Key
                </label>
                <select
                  value={serviceForm.icon}
                  onChange={(e) =>
                    setServiceForm({ ...serviceForm, icon: e.target.value })
                  }
                  className={inputCls}
                >
                  <option value="Bot">Bot (AI / Automation)</option>
                  <option value="TrendingUp">TrendingUp (SEO / Growth)</option>
                  <option value="Rocket">Rocket (Launch)</option>
                  <option value="ShieldCheck">ShieldCheck (Security / Care)</option>
                  <option value="Zap">Zap (General)</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-medium mb-1">
                  Description
                </label>
                <textarea
                  value={serviceForm.description}
                  onChange={(e) =>
                    setServiceForm({
                      ...serviceForm,
                      description: e.target.value,
                    })
                  }
                  rows={2}
                  required
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium mb-1">
                  Included Features (comma separated)
                </label>
                <input
                  value={serviceForm.features}
                  onChange={(e) =>
                    setServiceForm({ ...serviceForm, features: e.target.value })
                  }
                  className={inputCls}
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded-xl bg-primary hover:opacity-90 text-primary-foreground text-xs font-semibold transition flex items-center justify-center gap-1.5"
              >
                {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>
                  {editingServiceId ? "Save Changes" : "+ Add Service"}
                </span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 2. SKILLS */}
      {activeTab === "skills" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 p-4 sm:p-5 rounded-2xl bento-card h-fit">
            <div className="flex flex-wrap gap-2">
              {skills.map((sk) => (
                <span
                  key={sk.id}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-white/[0.07] text-xs font-medium text-zinc-900 dark:text-zinc-100"
                >
                  <span>{sk.name}</span>
                  <span className="font-mono text-[10px] text-primary">
                    {sk.level || 90}%
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDeleteSkill(sk.id)}
                    className="text-zinc-400 hover:text-rose-500"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bento-card h-fit space-y-3">
            <h2 className="font-display text-sm font-bold text-zinc-900 dark:text-white">
              Add Technical Skill
            </h2>
            <form onSubmit={handleAddSkill} className="space-y-3">
              <div>
                <label className="block text-[11px] font-medium mb-1">
                  Skill Name
                </label>
                <input
                  value={skillForm.name}
                  onChange={(e) =>
                    setSkillForm({ ...skillForm, name: e.target.value })
                  }
                  placeholder="e.g. Kubernetes"
                  required
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium mb-1">
                  Category
                </label>
                <input
                  value={skillForm.category}
                  onChange={(e) =>
                    setSkillForm({ ...skillForm, category: e.target.value })
                  }
                  placeholder="Frontend, Backend & APIs, Cloud & DevOps"
                  required
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium mb-1">
                  Proficiency (1–100)
                </label>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={skillForm.level}
                  onChange={(e) =>
                    setSkillForm({ ...skillForm, level: e.target.value })
                  }
                  className={inputCls}
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded-xl bg-primary hover:opacity-90 text-primary-foreground text-xs font-semibold transition flex items-center justify-center gap-1.5"
              >
                {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>+ Add Skill</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 3. EXPERIENCE */}
      {activeTab === "experience" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 space-y-2.5">
            {experiences.map((e) => (
              <div
                key={e.id}
                className="p-4 rounded-2xl bento-card flex items-start justify-between gap-3"
              >
                <div>
                  <div className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-white">
                    {e.role}
                  </div>
                  <div className="font-mono text-[11px] text-primary mt-0.5">
                    {e.company} · {e.period}
                  </div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5">
                    {e.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteExperience(e.id)}
                  className="text-xs text-rose-500 px-2 py-1 rounded-lg hover:bg-rose-500/10 transition"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bento-card h-fit space-y-3">
            <h2 className="font-display text-sm font-bold text-zinc-900 dark:text-white">
              Add Experience Entry
            </h2>
            <form onSubmit={handleAddExperience} className="space-y-3">
              <div>
                <label className="block text-[11px] font-medium mb-1">
                  Role Title
                </label>
                <input
                  value={expForm.role}
                  onChange={(e) =>
                    setExpForm({ ...expForm, role: e.target.value })
                  }
                  placeholder="Staff Full-Stack Engineer"
                  required
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium mb-1">
                  Company
                </label>
                <input
                  value={expForm.company}
                  onChange={(e) =>
                    setExpForm({ ...expForm, company: e.target.value })
                  }
                  required
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium mb-1">
                  Period
                </label>
                <input
                  value={expForm.period}
                  onChange={(e) =>
                    setExpForm({ ...expForm, period: e.target.value })
                  }
                  required
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium mb-1">
                  Description
                </label>
                <textarea
                  value={expForm.description}
                  onChange={(e) =>
                    setExpForm({ ...expForm, description: e.target.value })
                  }
                  rows={2}
                  required
                  className={inputCls}
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded-xl bg-primary hover:opacity-90 text-primary-foreground text-xs font-semibold transition flex items-center justify-center gap-1.5"
              >
                {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>+ Add Career Entry</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 4. TESTIMONIALS */}
      {activeTab === "testimonials" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 space-y-2.5">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="p-4 rounded-2xl bento-card flex items-start justify-between gap-3"
              >
                <div>
                  <div className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-white">
                    {t.clientName} · {t.company}
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400 italic mt-1">
                    &ldquo;{t.content}&rdquo;
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteTestimonial(t.id)}
                  className="text-xs text-rose-500 px-2 py-1 rounded-lg hover:bg-rose-500/10 transition"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bento-card h-fit space-y-3">
            <h2 className="font-display text-sm font-bold text-zinc-900 dark:text-white">
              Add Endorsement
            </h2>
            <form onSubmit={handleAddTestimonial} className="space-y-3">
              <div>
                <label className="block text-[11px] font-medium mb-1">
                  Client Name
                </label>
                <input
                  value={testForm.clientName}
                  onChange={(e) =>
                    setTestForm({ ...testForm, clientName: e.target.value })
                  }
                  required
                  className={inputCls}
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  value={testForm.clientRole}
                  onChange={(e) =>
                    setTestForm({ ...testForm, clientRole: e.target.value })
                  }
                  placeholder="Role"
                  className={inputCls}
                />
                <input
                  value={testForm.company}
                  onChange={(e) =>
                    setTestForm({ ...testForm, company: e.target.value })
                  }
                  placeholder="Company"
                  required
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium mb-1">
                  Quote
                </label>
                <textarea
                  value={testForm.content}
                  onChange={(e) =>
                    setTestForm({ ...testForm, content: e.target.value })
                  }
                  rows={3}
                  required
                  className={inputCls}
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded-xl bg-primary hover:opacity-90 text-primary-foreground text-xs font-semibold transition flex items-center justify-center gap-1.5"
              >
                {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>+ Add Quote</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
