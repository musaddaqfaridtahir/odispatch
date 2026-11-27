import {
  Truck,
  Snowflake,
  Container,
  Layers,
  Zap,
  Package,
  Rocket,
  Car,
  Navigation,
  Box,
  Anchor,
  ShieldCheck,
  Warehouse,
  FileText,
  DollarSign,
  Calculator,
  Users,
  BookOpen,
  Phone,
} from "lucide-react";

export function EquipmentIcon({
  name,
  className = "h-6 w-6",
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case "snowflake":
      return <Snowflake className={className} aria-hidden="true" />;
    case "container":
      return <Container className={className} aria-hidden="true" />;
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
    case "zap":
      return <Zap className={className} aria-hidden="true" />;
    case "package":
      return <Package className={className} aria-hidden="true" />;
    case "rocket":
      return <Rocket className={className} aria-hidden="true" />;
    case "car":
      return <Car className={className} aria-hidden="true" />;
    case "navigation":
      return <Navigation className={className} aria-hidden="true" />;
    case "box":
      return <Box className={className} aria-hidden="true" />;
    case "anchor":
      return <Anchor className={className} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "warehouse":
      return <Warehouse className={className} aria-hidden="true" />;
    case "file":
      return <FileText className={className} aria-hidden="true" />;
    case "dollar":
      return <DollarSign className={className} aria-hidden="true" />;
    case "calculator":
      return <Calculator className={className} aria-hidden="true" />;
    case "users":
      return <Users className={className} aria-hidden="true" />;
    case "book":
      return <BookOpen className={className} aria-hidden="true" />;
    case "phone":
      return <Phone className={className} aria-hidden="true" />;
    default:
      return <Truck className={className} aria-hidden="true" />;
  }
}
