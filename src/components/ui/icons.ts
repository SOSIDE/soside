import {
  Cpu,
  Compass,
  Rocket,
  FolderKanban,
  Leaf,
  GraduationCap,
  Building2,
  type LucideIcon,
} from "lucide-react";
import type { DivisionSlug } from "@/content/site";

export const divisionIcons: Record<DivisionSlug | "holding", LucideIcon> = {
  holding: Building2,
  technologies: Cpu,
  consulting: Compass,
  ventures: Rocket,
  projects: FolderKanban,
  sdg: Leaf,
  academy: GraduationCap,
};
