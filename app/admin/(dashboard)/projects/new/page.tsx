import { ProjectForm } from "../project-form";

export const metadata = {
  title: "New Project | Admin",
};

export default function NewProjectPage() {
  return (
    <div className="space-y-6">
      <div>
          <div className="font-mono text-[10.5px] text-indigo-500 dark:text-indigo-400">
            NEW PROJECT
          </div>
          <h1 className="font-display text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-white mt-0.5">
            Create New Project
          </h1>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              Publish a new case study or application to your portfolio.
            </p>
          </div>

          <ProjectForm />
      </div>
      );
}
