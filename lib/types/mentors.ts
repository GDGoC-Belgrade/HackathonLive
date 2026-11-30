export type EventRole = 'mentor' | 'jury' | 'speaker';

// Ugovor BE-02: tabela mentors i rute ostaju, naziv Guests postoji samo u korisničkom interfejsu.
export interface Mentor {
  id: number;
  hackathonId: number;
  name: string;
  // Profesionalna pozicija (npr. "Software Engineer"), ne uloga na događaju
  role: string;
  company: string | null;
  bio: string | null;
  // Uloge na događaju, bar jedna
  eventRoles: EventRole[];
  imageUrl: string | null;
  phoneNumber: string | null;
  email: string | null;
  linkedinUrl?: string | null;
  // null ili prazna lista znači da nema projekata
  projectUrls: string[] | null;
}
