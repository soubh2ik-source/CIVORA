import {
  Construction,
  Droplets,
  Lightbulb,
  ShieldAlert,
  Trash2,
  Zap,
} from 'lucide-react';
import { IssueCategory } from '../data/civicReports';

export function CategoryIcon({
  category,
  className = 'h-5 w-5',
}: {
  category: IssueCategory;
  className?: string;
}) {
  switch (category) {
    case 'Streetlights':
      return <Lightbulb className={className} aria-hidden="true" />;
    case 'Electricity & Power':
      return <Zap className={className} aria-hidden="true" />;
    case 'Water Supply':
      return <Droplets className={className} aria-hidden="true" />;
    case 'Roads & Traffic':
      return <Construction className={className} aria-hidden="true" />;
    case 'Waste & Sanitation':
      return <Trash2 className={className} aria-hidden="true" />;
    case 'Public Safety':
      return <ShieldAlert className={className} aria-hidden="true" />;
  }
}
