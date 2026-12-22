import { AppImage } from "@/components/ui/app-image";

import { projectArtwork } from "@/features/projects/data/project-artwork";
import type { CoreProject } from "@/features/projects/data/projects";
import { replaceUrlHash } from "@/features/projects/hooks/useUrlHash";

import { cn } from "@/lib/utils";

type Project = CoreProject["id"];
function openFromArtwork(id: Project) {
  replaceUrlHash(id);
  if (matchMedia("(width < 850px)").matches) {
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ block: "start" });
    });
  }
}

type ProjectArtProps = Readonly<{ active: string | null; preview: Project | null }>;

export function ProjectArt({ active, preview }: ProjectArtProps) {
  return (
    <div
      className="relative isolate mx-auto aspect-square w-[min(82vw,370px)] select-none wide:w-full"
      role="group"
      aria-label="Explore projects"
    >
      <div className="absolute inset-x-[9%] top-[66%] h-[13%] rounded-[50%] bg-indigo-950/25 blur-xl dark:bg-indigo-500/25" />
      <div className="absolute inset-x-[30%] top-[87%] h-[7%] rounded-[50%] bg-indigo-950/35 blur-md dark:bg-indigo-500/30" />
      {(Object.keys(projectArtwork) as Project[]).map((id) => {
        const { image, label, position } = projectArtwork[id];
        return (
          <button
            key={id}
            type="button"
            className={cn("group/art absolute rounded-[35%]", position)}
            aria-label={"Show " + label + " details"}
            aria-controls={"details-" + id}
            aria-expanded={active === id}
            onClick={() => openFromArtwork(id)}
            onContextMenu={(event) => event.preventDefault()}
          >
            <span
              className="block drop-shadow-[0_7px_6px_#10193a26] group-focus-visible/art:drop-shadow-[0_16px_12px_#0080ff47] data-[raised=true]:drop-shadow-[0_16px_12px_#0080ff47] effects:transition-[translate,filter] effects:duration-350 effects:ease-[cubic-bezier(.2,.8,.2,1)] effects:group-hover/art:translate-y-[clamp(-21px,-1.6vw,-12px)]! effects:group-hover/art:drop-shadow-[0_16px_12px_#0080ff47] effects:group-focus-visible/art:translate-y-[clamp(-21px,-1.6vw,-12px)]! effects:data-[raised=true]:translate-y-[clamp(-21px,-1.6vw,-12px)]! effects:data-[selected=true]:-translate-y-1"
              data-raised={preview === id}
              data-selected={active === id}
            >
              {image ? (
                <AppImage
                  src={"/images/projects/" + image.name + ".webp"}
                  sizes="(min-width: 1375px) 245px, (min-width: 850px) 19vw, (min-width: 450px) 163px, 36vw"
                  width={image.width}
                  height={image.height}
                  alt={label}
                  className="block h-auto w-full"
                />
              ) : (
                <span
                  role="img"
                  aria-label={label}
                  className="brand-mark block aspect-square w-full bg-brand"
                />
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
