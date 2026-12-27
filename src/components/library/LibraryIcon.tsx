import {
  BookOpen,
  Clock,
  Compass,
  Feather,
  GraduationCap,
  HeartHandshake,
  Landmark,
  Layers,
  MoonStar,
  ScrollText,
  Sun,
  Users,
} from 'lucide-react';
import type { LibraryIconKey } from '../../types/library';

interface LibraryIconProps {
  icon: LibraryIconKey;
  className?: string;
}

export function LibraryIcon({ icon, className = 'w-5 h-5' }: LibraryIconProps) {
  const props = { className, strokeWidth: 1.5, 'aria-hidden': true as const };

  switch (icon) {
    case 'book-open':
      return <BookOpen {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'scroll-text':
      return <ScrollText {...props} />;
    case 'sun':
      return <Sun {...props} />;
    case 'heart-handshake':
      return <HeartHandshake {...props} />;
    case 'compass':
      return <Compass {...props} />;
    case 'landmark':
      return <Landmark {...props} />;
    case 'feather':
      return <Feather {...props} />;
    case 'users':
      return <Users {...props} />;
    case 'clock':
      return <Clock {...props} />;
    case 'moon-star':
      return <MoonStar {...props} />;
    case 'graduation-cap':
      return <GraduationCap {...props} />;
    default:
      return <BookOpen {...props} />;
  }
}
