export interface NavLink {
  label: string;
  labelBn: string;
  href: string;
}

export interface Activity {
  id: string;
  icon: string;
  title: string;
  titleBn: string;
  description: string;
  descriptionBn: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface StatItem {
  value: string;
  label: string;
  labelBn: string;
}

export interface TeamMember {
  name: string;
  nameBn: string;
  role: string;
  roleBn: string;
  bloodGroup: string;
}
