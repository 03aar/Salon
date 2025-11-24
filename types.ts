export interface Influencer {
  id: string;
  name: string;
  handle: string;
  category: string;
  followers: string;
  image: string;
  description: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export enum QueryStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}