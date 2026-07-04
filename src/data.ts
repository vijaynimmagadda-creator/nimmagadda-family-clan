import { FamilyMember } from './types';

// App data containing initial demo lists for tabs and fallback styling
export const IMAGES = {
  amma: '',
  distinguishedMan: '',
  suresh: '',
  priya: '',
  vikram: '',
  patriarch: '',
  calendarElder: '',
  galleryElders: '',
  weddingDress: '',
};

// Initial family announcements / feed
export const INITIAL_FEED: any[] = [];

// Initial family chat room messages
export const INITIAL_MESSAGES: any[] = [];

// Initial Shared Photo Gallery
export const INITIAL_GALLERY: any[] = [];

// Shared Family Calendar Events
export const INITIAL_EVENTS: any[] = [];

export const DEFAULT_MEMBERS: FamilyMember[] = [
  { id: 'mem-1', name: 'Vijay Nimmagadda', relation: 'Self', avatar: '', birthYear: 1982, isAlive: true, email: 'vijay.nimmagadda@gmail.com', phone: '+91 98480 22338', location: 'Hyderabad, India', bio: 'Keeper of the family archives.', motherId: 'mem-2' },
  { id: 'mem-2', name: 'Amma (Sita Nimmagadda)', relation: 'Mother', avatar: '', birthYear: 1958, isAlive: true, email: 'sita.nimmagadda@family.com', location: 'Visakhapatnam, India', bio: 'Avid organic gardener.' },
  { id: 'mem-3', name: 'Suresh Nimmagadda', relation: 'Uncle', avatar: '', birthYear: 1961, isAlive: true, phone: '+91 99890 44552', location: 'Bangalore, India', bio: 'Senior chess mentor.' },
  { id: 'mem-4', name: 'Priya Nimmagadda', relation: 'Sister', avatar: '', birthYear: 1985, isAlive: true, email: 'priya.nimmagadda@gmail.com', location: 'San Jose, CA', bio: 'Software architect.', motherId: 'mem-2' },
  { id: 'mem-5', name: 'Vikram Nimmagadda', relation: 'Brother', avatar: '', birthYear: 1990, isAlive: true, location: 'London, UK', bio: 'History buff.', motherId: 'mem-2' }
];


