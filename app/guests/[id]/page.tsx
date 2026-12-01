import { notFound } from 'next/navigation';
import { Briefcase, ExternalLink, FolderGit2, Mail, Phone } from 'lucide-react';
import { getMentor } from '@/lib/services/mentors';
import { MENTOR_ROLE_LABELS } from '@/lib/mentors';
import { MentorAvatar } from '@/app/components/MentorAvatar';
import { MentorBackLink } from '@/app/components/MentorBackLink';
import { isValidLinkedinUrl } from '@/lib/linkedin-url';
import { getProjectUrlLabel, getValidProjectUrls } from '@/lib/project-urls';

export const dynamic = 'force-dynamic';

const MAX_POSTGRES_INT = 2147483647;

export default async function MentorDetailsPage({ params }: PageProps<'/guests/[id]'>) {
  const { id } = await params;

  if (!/^[1-9]\d*$/.test(id) || Number(id) > MAX_POSTGRES_INT) {
    notFound();
  }

  const mentor = await getMentor(id);

  if (!mentor) {
    notFound();
  }

  const linkedinUrl = mentor.linkedinUrl ?? '';
  const hasLinkedin = isValidLinkedinUrl(linkedinUrl);
  const email = mentor.email?.trim();
  const phoneNumber = mentor.phoneNumber?.trim();
  const projectUrls = getValidProjectUrls(mentor.projectUrls);

  // Contact section is hidden when there is nothing to show in it
  const hasContact = Boolean(email) || Boolean(phoneNumber) || hasLinkedin;

  return (
    <div className="mx-auto max-w-md text-gray-900">
      <MentorBackLink />

      <div className="flex flex-col items-center text-center">
        <MentorAvatar name={mentor.name} imageUrl={mentor.imageUrl} size={112} className="mb-4" />
        <h1 className="w-full break-words text-2xl font-bold">{mentor.name}</h1>

        {/* All roles at the event, e.g. Mentor + Speaker */}
        <ul aria-label="Roles" className="mt-2 flex flex-wrap justify-center gap-1.5">
          {mentor.eventRoles.map((role) => (
            <li
              key={role}
              className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-700"
            >
              {MENTOR_ROLE_LABELS[role]}
            </li>
          ))}
        </ul>

        <p className="mt-2 w-full break-words text-gray-600">{mentor.role}</p>
        {mentor.company && (
          <p className="mt-1 w-full break-words font-medium text-brand-green">{mentor.company}</p>
        )}
      </div>

      {mentor.bio && (
        <section className="mt-6">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-500">About</h2>
          {/* Keeps line breaks from the bio and wraps long words or links */}
          <p className="whitespace-pre-line wrap-anywhere leading-relaxed text-gray-700">{mentor.bio}</p>
        </section>
      )}

      {hasContact && (
        <section className="mt-6">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-500">Contact</h2>
          <div className="flex flex-col gap-3">
            {email && (
              <a
                href={`mailto:${email}`}
                className="flex min-h-14 items-center gap-3 rounded-2xl bg-brand-blue/10 p-4 transition active:scale-[0.98]"
              >
                <Mail className="h-5 w-5 shrink-0 text-brand-blue" aria-hidden="true" />
                {/* Smaller text so a typical email fits on one line on narrow phones */}
                <span className="min-w-0 wrap-anywhere text-sm">{email}</span>
              </a>
            )}
            {phoneNumber && (
              <a
                href={`tel:${phoneNumber.replace(/[^\d+]/g, '')}`}
                className="flex min-h-14 items-center gap-3 rounded-2xl bg-brand-green/10 p-4 transition active:scale-[0.98]"
              >
                <Phone className="h-5 w-5 shrink-0 text-brand-green" aria-hidden="true" />
                <span className="min-w-0 wrap-anywhere text-sm">{phoneNumber}</span>
              </a>
            )}
            {hasLinkedin && (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${mentor.name} on LinkedIn (opens in a new tab)`}
                className="flex min-h-14 items-center gap-3 rounded-2xl bg-brand-yellow/10 p-4 transition active:scale-[0.98]"
              >
                <Briefcase className="h-5 w-5 shrink-0 text-brand-yellow" aria-hidden="true" />
                <span className="min-w-0 flex-1 text-sm">LinkedIn profile</span>
                <ExternalLink className="h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
              </a>
            )}
          </div>
        </section>
      )}

      {projectUrls.length > 0 && (
        <section className="mt-6">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-500">Projects</h2>
          <ul className="flex flex-col gap-3">
            {projectUrls.map((url) => (
              <li key={url}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-14 items-center gap-3 rounded-2xl bg-brand-red/10 p-4 transition active:scale-[0.98]"
                >
                  <FolderGit2 className="h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
                  {/* <wbr> after each "/" so a long link breaks between path parts, not in the middle of a word */}
                  <span className="min-w-0 flex-1 wrap-anywhere text-sm">
                    {getProjectUrlLabel(url)
                      .split('/')
                      .map((part, index) => (
                        <span key={index}>
                          {index > 0 && '/'}
                          <wbr />
                          {part}
                        </span>
                      ))}
                  </span>
                  <span className="sr-only">(opens in a new tab)</span>
                  <ExternalLink className="h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
