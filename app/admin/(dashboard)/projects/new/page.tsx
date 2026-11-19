import { ProjectForm } from "../project-form";

export const metadata = {
  title: "New Project | Admin",
};

export default function NewProjectPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Create New Project
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Publish a new case study or application to your portfolio.
        </p>
      </div>

      <ProjectForm />
    </div>
  );
}

