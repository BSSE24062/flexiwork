import {
  BookOpen,
  Coffee,
  Code2,
  Film,
  Layers,
  Palette,
  Receipt,
  Sparkles,
  Wind,
  Wrench,
  Zap,
} from "lucide-react";
import type { CategoryId } from "@/lib/marketplace-data";

export function CategoryIcon({
  category,
  className = "size-4",
}: {
  category: CategoryId;
  className?: string;
}) {
  switch (category) {
    case "electrician":
      return <Zap className={className} />;
    case "barista":
      return <Coffee className={className} />;
    case "cashier":
      return <Receipt className={className} />;
    case "plumber":
      return <Wrench className={className} />;
    case "ac":
      return <Wind className={className} />;
    case "cleaning":
      return <Sparkles className={className} />;
    case "video":
      return <Film className={className} />;
    case "programmer":
      return <Code2 className={className} />;
    case "design":
      return <Palette className={className} />;
    case "tutor":
      return <BookOpen className={className} />;
    default:
      return <Layers className={className} />;
  }
}
