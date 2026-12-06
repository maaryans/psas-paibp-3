import { BookOpen, HeartHandshake, Landmark, MoonStar, Sun } from 'lucide-react';

interface BabIconProps {
  babId: string;
  className?: string;
}

export default function BabIcon({ babId, className = 'h-5 w-5' }: BabIconProps) {
  switch (babId) {
    case 'bab-1':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'bab-2':
      return <Sun className={className} aria-hidden="true" />;
    case 'bab-3':
      return <HeartHandshake className={className} aria-hidden="true" />;
    case 'bab-4':
      return <MoonStar className={className} aria-hidden="true" />;
    case 'bab-5':
      return <Landmark className={className} aria-hidden="true" />;
    default:
      return <BookOpen className={className} aria-hidden="true" />;
  }
}
