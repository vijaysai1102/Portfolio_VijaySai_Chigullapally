import type { ReactNode, SVGProps } from 'react';

// Line icons drawn to match the Megatron desktop app's 1.5px outline style; all are decorative.
function Icon({ children, ...props }: SVGProps<SVGSVGElement> & { children: ReactNode }) {
  return <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...props}>{children}</svg>;
}

export const SkillsIcon = (props: SVGProps<SVGSVGElement>) => <Icon {...props}><path d="M9.5 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5.2A3 3 0 0 0 7 17a3 3 0 0 0 5 2V6a2.5 2.5 0 0 0-2.5-2Z" /><path d="M15 8h5M15 12h4M15 16h5" /></Icon>;
export const PluginsIcon = (props: SVGProps<SVGSVGElement>) => <Icon {...props}><rect x="4" y="10" width="6" height="6" rx="1" /><rect x="10" y="10" width="6" height="6" rx="1" /><rect x="4" y="16" width="6" height="4" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /></Icon>;
export const UsageIcon = (props: SVGProps<SVGSVGElement>) => <Icon {...props}><path d="M4 4v16h16" /><path d="M9 16v-4M13 16V8M17 16v-6" /></Icon>;
export const SettingsIcon = (props: SVGProps<SVGSVGElement>) => <Icon {...props}><circle cx="12" cy="12" r="3" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" /></Icon>;
export const ListIcon = (props: SVGProps<SVGSVGElement>) => <Icon {...props}><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" /></Icon>;
export const GlobeIcon = (props: SVGProps<SVGSVGElement>) => <Icon {...props}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></Icon>;
export const FolderIcon = (props: SVGProps<SVGSVGElement>) => <Icon {...props}><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" /></Icon>;
export const UserIcon = (props: SVGProps<SVGSVGElement>) => <Icon {...props}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></Icon>;
export const ActivityIcon = (props: SVGProps<SVGSVGElement>) => <Icon {...props}><path d="M3 12h4l3-8 4 16 3-8h4" /></Icon>;
export const SearchIcon = (props: SVGProps<SVGSVGElement>) => <Icon {...props}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></Icon>;
export const SparkIcon = (props: SVGProps<SVGSVGElement>) => <Icon {...props}><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" /></Icon>;
export const CheckCircleIcon = (props: SVGProps<SVGSVGElement>) => <Icon {...props}><circle cx="12" cy="12" r="9" /><path d="m8.5 12 2.5 2.5 4.5-5" /></Icon>;
export const AlertCircleIcon = (props: SVGProps<SVGSVGElement>) => <Icon {...props}><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5M12 16.5h.01" /></Icon>;
export const HelpCircleIcon = (props: SVGProps<SVGSVGElement>) => <Icon {...props}><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.2M12 16.5h.01" /></Icon>;
export const PowerIcon = (props: SVGProps<SVGSVGElement>) => <Icon {...props}><path d="M12 3v8" /><path d="M7 6.5a7 7 0 1 0 10 0" /></Icon>;

export const PlugIcon = (props: SVGProps<SVGSVGElement>) => <Icon {...props}><path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0Z" /><path d="M12 17v4" /></Icon>;
export const CloudIcon = (props: SVGProps<SVGSVGElement>) => <Icon {...props}><path d="M7 18a4 4 0 0 1-.6-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9Z" /></Icon>;
export const RadarIcon = (props: SVGProps<SVGSVGElement>) => <Icon {...props}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><path d="M12 12l5-5" /></Icon>;
export const KeyIcon = (props: SVGProps<SVGSVGElement>) => <Icon {...props}><circle cx="8" cy="15" r="4" /><path d="m11 12 9-9M17 6l3 3" /></Icon>;
export const XCircleIcon = (props: SVGProps<SVGSVGElement>) => <Icon {...props}><circle cx="12" cy="12" r="9" /><path d="m9 9 6 6M15 9l-6 6" /></Icon>;
export const AlertTriangleIcon = (props: SVGProps<SVGSVGElement>) => <Icon {...props}><path d="M12 4 2.5 20h19Z" /><path d="M12 10v4M12 17h.01" /></Icon>;
export const ClockIcon = (props: SVGProps<SVGSVGElement>) => <Icon {...props}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Icon>;
export const RefreshIcon = (props: SVGProps<SVGSVGElement>) => <Icon {...props}><path d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16M20 20v-4h-4" /></Icon>;
export const PlusIcon = (props: SVGProps<SVGSVGElement>) => <Icon {...props}><path d="M12 5v14M5 12h14" /></Icon>;

/** The Megatron mark: a lime tile holding an open ring. */
export function MegatronMark() {
  return <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><rect width="24" height="24" rx="6" className="fill-accent" /><path d="M16.5 8.2A6 6 0 1 0 17.6 14" fill="none" strokeWidth={3} strokeLinecap="round" className="stroke-accent-ink" /></svg>;
}
