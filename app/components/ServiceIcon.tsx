import { Activity, Shield, User, Brain, Zap, Compass } from 'lucide-react';
import type { ServiceIconKey } from '@/app/data/services';

export function ServiceIcon({
  iconKey,
  className = 'w-5 h-5 text-forest',
}: {
  iconKey: ServiceIconKey;
  className?: string;
}) {
  switch (iconKey) {
    case 'activity':
      return <Activity className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'shield':
      return <Shield className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'user':
      return <User className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'brain':
      return <Brain className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'zap':
      return <Zap className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} strokeWidth={1.75} aria-hidden="true" />;
  }
}
