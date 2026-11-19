"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  createServiceAction,
  deleteServiceAction,
  createSkillAction,
  deleteSkillAction,
  createExperienceAction,
  deleteExperienceAction,
  createTestimonialAction,
  deleteTestimonialAction,
} from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { toast } from "sonner";
import {
  Briefcase,
  Code2,
  GraduationCap,
  MessageSquareQuote,
  Plus,
  Trash2,
  Loader2,
} from "lucide-react";

type Service = {
  id: string;
  slug: string;
  title: string;
  description: string;
  icon: string;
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
  const [activeTab, setActiveTab] = useState<"services" | "skills" | "experience" | "testimonials">("services");
  const [loading, setLoading] = useState(false);

  // Forms state
  const [serviceForm, setServiceForm] = useState({
    title: "",
    description: "",
    icon: "Code",
    features: "Feature 1, Feature 2",
  });

  const [skillForm, setSkillForm] = useState({
    name: "",
    category: "Frontend",
    level: "90",
  });

  const [expForm, setExpForm] = useState({
    role: "",
    company: "",
    location: "Remote",
    period: "2024 - Present",
    description: "",
    achievements: "Key achievement 1, Key achievement 2",
    skills: "Next.js, TypeScript, PostgreSQL",
  });

  const [testForm, setTestForm] = useState({
    clientName: "",
    clientRole: "Founder & CTO",
    company: "",
    content: "",
    rating: "5",
  });

  // Services Handlers
  async function handleAddService(e: React.FormEvent) {
    e.preventDefault();
    if (!serviceForm.title || !serviceForm.description) {
      toast.error("Title and description are required.");
      return;
    }
    setLoading(true);
    try {
      await createServiceAction({
        title: serviceForm.title,
        description: serviceForm.description,
        icon: serviceForm.icon,
        features: serviceForm.features.split(",").map((f) => f.trim()).filter(Boolean),
      });
      toast.success("Service added successfully");
      setServiceForm({ title: "", description: "", icon: "Code", features: "" });
      router.refresh();
    } catch {
      toast.error("Failed to add service");
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteService(id: string) {
    if (!confirm("Delete this service?")) return;
    try {
      await deleteServiceAction(id);
      toast.success("Service deleted");
      router.refresh();
    } catch {
      toast.error("Failed to delete service");
    }
  }

  // Skills Handlers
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
        level: parseInt(skillForm.level, 10) || 80,
      });
      toast.success("Skill added");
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
      toast.success("Skill deleted");
      router.refresh();
    } catch {
      toast.error("Failed to delete skill");
    }
  }

  // Experience Handlers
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
        achievements: expForm.achievements.split(",").map((a) => a.trim()).filter(Boolean),
        skills: expForm.skills.split(",").map((s) => s.trim()).filter(Boolean),
      });
      toast.success("Experience added");
      setExpForm({
        role: "",
        company: "",
        location: "Remote",
        period: "2024 - Present",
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
      toast.success("Experience deleted");
      router.refresh();
    } catch {
      toast.error("Failed to delete experience");
    }
  }

  // Testimonial Handlers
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
      toast.success("Testimonial added");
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
      toast.success("Testimonial deleted");
      router.refresh();
    } catch {
      toast.error("Failed to delete testimonial");
    }
  }

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="flex border-b border-slate-200 space-x-1 sm:space-x-4 bg-white px-4 py-2 rounded-xl shadow-sm">
        {[
          { key: "services" as const, label: "Services", icon: Briefcase, count: services.length },
          { key: "skills" as const, label: "Skills", icon: Code2, count: skills.length },
          { key: "experience" as const, label: "Experience", icon: GraduationCap, count: experiences.length },
          { key: "testimonials" as const, label: "Testimonials", icon: MessageSquareQuote, count: testimonials.length },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center space-x-2 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                isActive
                  ? "bg-slate-900 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${isActive ? "bg-slate-800 text-slate-200" : "bg-slate-200 text-slate-700"}`}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* ──────────────── 1. SERVICES TAB ──────────────── */}
      {activeTab === "services" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-lg font-semibold text-slate-900">Current Services ({services.length})</h2>
            <div className="space-y-3">
              {services.map((s) => (
                <div key={s.id} className="p-4 rounded-xl border border-slate-200 bg-white flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-slate-900">{s.title}</h3>
                    <p className="text-xs text-slate-500 mt-1">{s.description}</p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {s.features.map((f, i) => (
                        <Badge key={i} variant="outline" className="text-[10px] bg-slate-50">
                          {f}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={() => handleDeleteService(s.id)}
                    className="text-slate-400 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Add New Service</CardTitle>
                <CardDescription>Offer a new consulting or engineering service</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddService} className="space-y-3">
                  <div>
                    <Label className="text-xs">Service Title</Label>
                    <Input
                      value={serviceForm.title}
                      onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
                      placeholder="e.g. Next.js MVP Engineering"
                      required
                    />
                  </div>
                  <div>
                    <Label className="text-xs">Description</Label>
                    <Textarea
                      value={serviceForm.description}
                      onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                      placeholder="High-velocity development for early stage teams"
                      rows={2}
                      required
                    />
                  </div>
                  <div>
                    <Label className="text-xs">Features (comma separated)</Label>
                    <Input
                      value={serviceForm.features}
                      onChange={(e) => setServiceForm({ ...serviceForm, features: e.target.value })}
                      placeholder="Feature A, Feature B"
                    />
                  </div>
                  <Button type="submit" disabled={loading} size="sm" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4 mr-1" />}
                    Add Service
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* ──────────────── 2. SKILLS TAB ──────────────── */}
      {activeTab === "skills" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-lg font-semibold text-slate-900">Technical Skills ({skills.length})</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {skills.map((s) => (
                <div key={s.id} className="p-3 rounded-lg border border-slate-200 bg-white flex items-center justify-between">
                  <div>
                    <div className="font-medium text-slate-800 text-sm">{s.name}</div>
                    <div className="text-[11px] text-slate-400">{s.category}</div>
                  </div>
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={() => handleDeleteSkill(s.id)}
                    className="text-slate-400 hover:text-rose-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Add Technical Skill</CardTitle>
                <CardDescription>Add a language, framework, or cloud tool</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddSkill} className="space-y-3">
                  <div>
                    <Label className="text-xs">Skill Name</Label>
                    <Input
                      value={skillForm.name}
                      onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })}
                      placeholder="e.g. Next.js, Redis, Docker"
                      required
                    />
                  </div>
                  <div>
                    <Label className="text-xs">Category</Label>
                    <Input
                      value={skillForm.category}
                      onChange={(e) => setSkillForm({ ...skillForm, category: e.target.value })}
                      placeholder="Frontend, Backend, DevOps, Tools"
                      required
                    />
                  </div>
                  <div>
                    <Label className="text-xs">Proficiency Level (1-100)</Label>
                    <Input
                      type="number"
                      min={1}
                      max={100}
                      value={skillForm.level}
                      onChange={(e) => setSkillForm({ ...skillForm, level: e.target.value })}
                    />
                  </div>
                  <Button type="submit" disabled={loading} size="sm" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4 mr-1" />}
                    Add Skill
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* ──────────────── 3. EXPERIENCE TAB ──────────────── */}
      {activeTab === "experience" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-lg font-semibold text-slate-900">Career Timeline ({experiences.length})</h2>
            <div className="space-y-3">
              {experiences.map((exp) => (
                <div key={exp.id} className="p-4 rounded-xl border border-slate-200 bg-white">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-slate-900">{exp.role}</h3>
                      <div className="text-xs text-blue-600 font-medium">{exp.company} • {exp.period}</div>
                      <p className="text-xs text-slate-600 mt-2">{exp.description}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => handleDeleteExperience(exp.id)}
                      className="text-slate-400 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-3">
                    {exp.skills.map((sk, i) => (
                      <span key={i} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Add Experience Entry</CardTitle>
                <CardDescription>Add a previous job, contract, or position</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddExperience} className="space-y-3">
                  <div>
                    <Label className="text-xs">Role Title</Label>
                    <Input
                      value={expForm.role}
                      onChange={(e) => setExpForm({ ...expForm, role: e.target.value })}
                      placeholder="e.g. Senior Full-Stack Engineer"
                      required
                    />
                  </div>
                  <div>
                    <Label className="text-xs">Company / Client</Label>
                    <Input
                      value={expForm.company}
                      onChange={(e) => setExpForm({ ...expForm, company: e.target.value })}
                      placeholder="Company Name"
                      required
                    />
                  </div>
                  <div>
                    <Label className="text-xs">Period</Label>
                    <Input
                      value={expForm.period}
                      onChange={(e) => setExpForm({ ...expForm, period: e.target.value })}
                      placeholder="e.g. 2023 - Present"
                      required
                    />
                  </div>
                  <div>
                    <Label className="text-xs">Description</Label>
                    <Textarea
                      value={expForm.description}
                      onChange={(e) => setExpForm({ ...expForm, description: e.target.value })}
                      placeholder="Key responsibilities and achievements..."
                      rows={2}
                      required
                    />
                  </div>
                  <div>
                    <Label className="text-xs">Skills (comma separated)</Label>
                    <Input
                      value={expForm.skills}
                      onChange={(e) => setExpForm({ ...expForm, skills: e.target.value })}
                      placeholder="Next.js, TypeScript, PostgreSQL"
                    />
                  </div>
                  <Button type="submit" disabled={loading} size="sm" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4 mr-1" />}
                    Add Experience
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* ──────────────── 4. TESTIMONIALS TAB ──────────────── */}
      {activeTab === "testimonials" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-lg font-semibold text-slate-900">Client Recommendations ({testimonials.length})</h2>
            <div className="space-y-3">
              {testimonials.map((t) => (
                <div key={t.id} className="p-4 rounded-xl border border-slate-200 bg-white flex justify-between items-start">
                  <div>
                    <p className="text-xs text-slate-700 italic">&quot;{t.content}&quot;</p>
                    <div className="mt-2">
                      <div className="text-sm font-semibold text-slate-900">{t.clientName}</div>
                      <div className="text-xs text-slate-400">{t.clientRole} at {t.company}</div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={() => handleDeleteTestimonial(t.id)}
                    className="text-slate-400 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Add Client Testimonial</CardTitle>
                <CardDescription>Social proof from clients or tech leaders</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddTestimonial} className="space-y-3">
                  <div>
                    <Label className="text-xs">Client Name</Label>
                    <Input
                      value={testForm.clientName}
                      onChange={(e) => setTestForm({ ...testForm, clientName: e.target.value })}
                      placeholder="e.g. Alex Rivera"
                      required
                    />
                  </div>
                  <div>
                    <Label className="text-xs">Role & Company</Label>
                    <div className="grid grid-cols-2 gap-2">
                      <Input
                        value={testForm.clientRole}
                        onChange={(e) => setTestForm({ ...testForm, clientRole: e.target.value })}
                        placeholder="Founder & CTO"
                      />
                      <Input
                        value={testForm.company}
                        onChange={(e) => setTestForm({ ...testForm, company: e.target.value })}
                        placeholder="Company"
                      />
                    </div>
                  </div>
                  <div>
                    <Label className="text-xs">Quote / Content</Label>
                    <Textarea
                      value={testForm.content}
                      onChange={(e) => setTestForm({ ...testForm, content: e.target.value })}
                      placeholder="Rahul is one of the sharpest engineers..."
                      rows={3}
                      required
                    />
                  </div>
                  <Button type="submit" disabled={loading} size="sm" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4 mr-1" />}
                    Add Testimonial
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}

