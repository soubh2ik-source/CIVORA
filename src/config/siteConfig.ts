export interface NavItem {
  label: string;
  to: string;
}

export interface HeroStatItem {
  id: string;
  value: string;
  label: string;
  icon: 'users' | 'check' | 'building';
}

export interface SiteConfig {
  brand: {
    name: string;
    tagline: string;
    badgeText: string;
    email: string;
    helpline: string;
  };
  navigation: {
    items: NavItem[];
    ctaLabel: string;
    ctaTo: string;
  };
  hero: {
    title: string;
    subtitleLead: string;
    subtitleAccent: string;
    description: string;
    primaryCta: {
      label: string;
      to: string;
    };
    secondaryCta: {
      label: string;
    };
    layers: {
      showCityscape: boolean;
      showArcOverlay: boolean;
      showFloatingPin: boolean;
      cityscapeImage: string;
      cityscapeAlt: string;
      floatingPinLabel: string;
    };
    stats: HeroStatItem[];
  };
  footer: {
    summary: string;
    copyright: string;
  };
}

/**
 * Centralized editable site configuration.
 * Update copy, links, stats, or toggle individual hero layers here
 * without altering layout or component code.
 */
export const siteConfig: SiteConfig = {
  brand: {
    name: 'CIVORA',
    tagline: 'Together for a Better Tomorrow',
    badgeText: 'Smarter Cities. Stronger Communities.',
    email: 'support@civora.city',
    helpline: '1800-248-672',
  },
  navigation: {
    items: [
      { label: 'Home', to: '/' },
      { label: 'Report', to: '/report' },
      { label: 'Track', to: '/track' },
      { label: 'About', to: '/about' },
      { label: 'Contact', to: '/contact' },
    ],
    ctaLabel: 'Get Started',
    ctaTo: '/get-started',
  },
  hero: {
    title: 'CIVORA',
    subtitleLead: 'Report. Connect.',
    subtitleAccent: 'Resolve.',
    description:
      'A modern platform to report civic issues, track progress, and help build a better, cleaner and safer city together.',
    primaryCta: {
      label: 'Report an Issue',
      to: '/report',
    },
    secondaryCta: {
      label: 'Watch Demo',
    },
    layers: {
      showCityscape: true,
      showArcOverlay: false,
      showFloatingPin: false,
      cityscapeImage: '/images/hero-cityscape.jpg',
      cityscapeAlt: 'Monochrome city skyline and elevated highway',
      floatingPinLabel: 'Issue Reported',
    },
    stats: [
      {
        id: 'citizens',
        value: '10K+',
        label: 'Active Citizens',
        icon: 'users',
      },
      {
        id: 'resolved',
        value: '5K+',
        label: 'Issues Resolved',
        icon: 'check',
      },
      {
        id: 'municipalities',
        value: '100+',
        label: 'Supported Municipalities',
        icon: 'building',
      },
    ],
  },
  footer: {
    summary:
      'Connecting residents and city management teams to identify local issues by area and resolve them transparently.',
    copyright: 'CIVORA Civic Platform',
  },
};
