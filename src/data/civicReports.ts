export type IssueCategory =
  | 'Streetlights'
  | 'Electricity & Power'
  | 'Water Supply'
  | 'Roads & Traffic'
  | 'Waste & Sanitation'
  | 'Public Safety';

export type IssueStatus = 'Reported' | 'Acknowledged' | 'In Progress' | 'Resolved';

export type IssueUrgency = 'Low' | 'Medium' | 'High' | 'Critical';

export interface ManagementUpdate {
  id: string;
  author: string;
  role: string;
  message: string;
  timestamp: string;
}

export interface CivicReport {
  id: string;
  title: string;
  category: IssueCategory;
  area: string;
  street: string;
  description: string;
  status: IssueStatus;
  urgency: IssueUrgency;
  reportedBy: string;
  createdAt: string;
  upvotes: number;
  assignedTeam: string;
  eta?: string;
  updates: ManagementUpdate[];
}

export const CITY_AREAS = [
  'Sector 4 — North Ridge',
  'Central Avenue & Metro Circle',
  'Greenpark Ward 12',
  'Riverside East',
  'Oakwood Residential',
  'Market Square District',
] as const;

export const ISSUE_CATEGORIES: {
  name: IssueCategory;
  shortDesc: string;
  department: string;
}[] = [
  {
    name: 'Streetlights',
    shortDesc: 'Broken poles, dark corridors, flickering lamps',
    department: 'Municipal Lighting Dept.',
  },
  {
    name: 'Electricity & Power',
    shortDesc: 'Delayed supply, unscheduled outages, voltage drops',
    department: 'Grid & Power Operations',
  },
  {
    name: 'Water Supply',
    shortDesc: 'Pipeline leaks, low pressure, irregular timing',
    department: 'Water Works Division',
  },
  {
    name: 'Roads & Traffic',
    shortDesc: 'Potholes, broken signals, unsafe crossings',
    department: 'Public Works & Mobility',
  },
  {
    name: 'Waste & Sanitation',
    shortDesc: 'Missed pickups, overflowing bins, blocked drains',
    department: 'City Sanitation Unit',
  },
  {
    name: 'Public Safety',
    shortDesc: 'Exposed wiring, fallen trees, damaged walkways',
    department: 'Civic Safety Response',
  },
];

export const INITIAL_REPORTS: CivicReport[] = [
  {
    id: 'CIV-2048',
    title: 'Main corridor streetlights non-functional for 3 nights',
    category: 'Streetlights',
    area: 'Sector 4 — North Ridge',
    street: 'Elm Park Lane & Bus Stop 7',
    description:
      'Six consecutive LED poles along the pedestrian stretch have been completely dark since Tuesday evening, creating safety concerns for evening commuters.',
    status: 'In Progress',
    urgency: 'High',
    reportedBy: 'Ananya Sharma',
    createdAt: '2h ago',
    upvotes: 42,
    assignedTeam: 'Lighting Crew B',
    eta: 'Today, 6:00 PM',
    updates: [
      {
        id: 'u-1',
        author: 'R. Verma',
        role: 'Municipal Lighting Lead',
        message:
          'Feeder relay fault identified at Junction Box 4B. Technician crew dispatched with replacement driver module.',
        timestamp: '45m ago',
      },
    ],
  },
  {
    id: 'CIV-2047',
    title: 'Evening electricity supply delayed by 2–3 hours daily',
    category: 'Electricity & Power',
    area: 'Greenpark Ward 12',
    street: 'Block C & Maple Apartments',
    description:
      'Power restoration after scheduled afternoon maintenance has been consistently delayed past 8:30 PM without advance notice to residents.',
    status: 'Acknowledged',
    urgency: 'Critical',
    reportedBy: 'Tariq Mahmood',
    createdAt: '4h ago',
    upvotes: 67,
    assignedTeam: 'Grid Dispatch North',
    eta: 'Reviewing Feeder Schedule',
    updates: [
      {
        id: 'u-2',
        author: 'S. Kulkarni',
        role: 'Grid Operations Supervisor',
        message:
          'Load balancing logs for Ward 12 substation are under review. SMS alert timings will be updated today.',
        timestamp: '1h ago',
      },
    ],
  },
  {
    id: 'CIV-2044',
    title: 'Deep pothole near Central Metro pedestrian crossing',
    category: 'Roads & Traffic',
    area: 'Central Avenue & Metro Circle',
    street: 'Gate 2 Approach Road',
    description:
      'Water accumulation has widened the asphalt break near the crosswalk, slowing traffic and splashing pedestrians.',
    status: 'Reported',
    urgency: 'Medium',
    reportedBy: 'David Chen',
    createdAt: '6h ago',
    upvotes: 29,
    assignedTeam: 'Unassigned',
    updates: [],
  },
  {
    id: 'CIV-2039',
    title: 'Early morning water pressure drop across Riverside East',
    category: 'Water Supply',
    area: 'Riverside East',
    street: 'Canal View Road (Houses 14–48)',
    description:
      'Morning supply window between 6:00 AM and 8:00 AM has very low pressure on upper floors for the past two days.',
    status: 'In Progress',
    urgency: 'High',
    reportedBy: 'Meera Nair',
    createdAt: '1d ago',
    upvotes: 35,
    assignedTeam: 'Water Works Squad 2',
    eta: 'Tomorrow, 9:00 AM',
    updates: [
      {
        id: 'u-3',
        author: 'K. Patel',
        role: 'Water Works Engineer',
        message:
          'Valve inspection underway near Canal Booster Station to restore normal line pressure.',
        timestamp: '5h ago',
      },
    ],
  },
  {
    id: 'CIV-2031',
    title: 'Overflowing recycling bins behind Market Square Plaza',
    category: 'Waste & Sanitation',
    area: 'Market Square District',
    street: 'East Service Alley',
    description:
      'Two communal bins were missed during the morning collection route and need immediate clearance.',
    status: 'Resolved',
    urgency: 'Medium',
    reportedBy: 'Elena Rostova',
    createdAt: '2d ago',
    upvotes: 18,
    assignedTeam: 'Sanitation Unit 4',
    eta: 'Completed',
    updates: [
      {
        id: 'u-4',
        author: 'M. Hassan',
        role: 'Sanitation Coordinator',
        message:
          'Cleared by Sanitation Unit 4 and added an extra afternoon pickup slot for weekend market days.',
        timestamp: '1d ago',
      },
    ],
  },
  {
    id: 'CIV-2026',
    title: 'Exposed junction box cover near Oakwood School lane',
    category: 'Public Safety',
    area: 'Oakwood Residential',
    street: 'Pinecrest Walk',
    description:
      'Metal cover plate on the sidewalk utility box is loose and partially open near the school footpath.',
    status: 'Resolved',
    urgency: 'Critical',
    reportedBy: 'Priya Menon',
    createdAt: '3d ago',
    upvotes: 54,
    assignedTeam: 'Safety Rapid Team',
    eta: 'Completed',
    updates: [
      {
        id: 'u-5',
        author: 'A. Bose',
        role: 'Safety Response Officer',
        message:
          'Junction box insulated, locked with a new tamper-proof cover, and verified safe.',
        timestamp: '2d ago',
      },
    ],
  },
];
