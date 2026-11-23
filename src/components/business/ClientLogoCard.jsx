import FallbackImage from "@/components/ui/FallbackImage";

/**
 * A logo-wall tile — unlike ProjectCard (built for case-study photos with
 * object-cover crop), this never crops the image: logos get object-contain
 * inside a neutral padded box so wide/transparent brand marks stay intact.
 * Missing or failed logos fall back to the shared default placeholder.
 */
export default function ClientLogoCard({ project }) {
  return <div className="flex flex-col items-center gap-4 rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent/50">
      <div className="relative flex h-32 w-full items-center justify-center">
        <FallbackImage src={project.image} alt={project.title} fill sizes="280px" className="object-contain" />
      </div>
      <span className="text-center text-sm font-medium text-fg">{project.title}</span>
    </div>;
}
