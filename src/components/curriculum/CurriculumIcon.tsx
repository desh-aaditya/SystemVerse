import {
  Activity,
  Boxes,
  Cloud,
  Compass,
  Cpu,
  Database,
  GitMerge,
  Globe,
  Layers,
  MessageSquare,
  Network,
  Shield,
  Zap,
  type LucideProps,
} from 'lucide-react';
import type { ModuleIconId } from '../../data/curriculum/types';

const iconMap: Record<ModuleIconId, React.ComponentType<LucideProps>> = {
  compass: Compass,
  globe: Globe,
  network: Network,
  database: Database,
  zap: Zap,
  'message-square': MessageSquare,
  'git-merge': GitMerge,
  boxes: Boxes,
  activity: Activity,
  shield: Shield,
  cloud: Cloud,
  cpu: Cpu,
  layers: Layers,
};

export interface CurriculumIconProps extends LucideProps {
  iconId: ModuleIconId;
}

export function CurriculumIcon({ iconId, ...props }: CurriculumIconProps) {
  const Icon = iconMap[iconId] ?? Layers;
  return <Icon aria-hidden="true" {...props} />;
}
