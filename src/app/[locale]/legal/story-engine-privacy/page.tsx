import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy — Story Engine Publisher',
  description:
    'Privacy policy for Story Engine Publisher, a personal content publishing tool for Facebook Pages owned by the operator.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function StoryEnginePrivacyPage() {
  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-xs text-th-dim mb-2">
          <span className="text-th-prompt">$</span> cat legal/story-engine-privacy.md
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-th-heading mb-2">
          Privacy Policy
        </h1>
        <p className="text-sm text-th-secondary mb-10">
          Story Engine Publisher &bull; Last updated: April 11, 2026
        </p>

        <div className="border border-th-border bg-th-card p-6 sm:p-8 space-y-8 text-th-primary">
          <section>
            <h2 className="text-lg font-medium text-th-accent mb-3">1. Overview</h2>
            <p className="leading-relaxed text-sm">
              Story Engine Publisher (&quot;the App&quot;) is a personal, single-operator
              content publishing tool used exclusively by its owner to publish
              video content to Facebook Pages that the owner administers. The
              App is not offered as a service to third parties and does not
              serve end users other than the operator.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium text-th-accent mb-3">2. Data Collection</h2>
            <p className="leading-relaxed text-sm mb-3">
              The App does not collect, store, or process any personal data
              from third-party users. The only data handled by the App is:
            </p>
            <ul className="space-y-1.5 text-sm">
              <li>
                <span className="text-th-accent-soft mr-2">-</span>
                Page Access Tokens for Facebook Pages owned and administered by the operator
              </li>
              <li>
                <span className="text-th-accent-soft mr-2">-</span>
                Video files, thumbnails, captions, and metadata (titles, descriptions, tags) authored by the operator
              </li>
              <li>
                <span className="text-th-accent-soft mr-2">-</span>
                Published post IDs and URLs returned by the Facebook Graph API for tracking purposes
              </li>
              <li>
                <span className="text-th-accent-soft mr-2">-</span>
                Aggregated analytics metrics (views, reach, engagement) pulled from the operator&apos;s own Pages
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-medium text-th-accent mb-3">3. Data Storage</h2>
            <p className="leading-relaxed text-sm">
              All Page Access Tokens and analytics data are stored locally on
              the operator&apos;s machine. No data is transmitted to any third-party
              server other than Meta&apos;s Graph API during the course of normal
              publishing operations.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium text-th-accent mb-3">4. Data Sharing</h2>
            <p className="leading-relaxed text-sm">
              The App does not share any data with third parties. All API
              interactions occur directly between the operator&apos;s local
              environment and Meta&apos;s Graph API servers under the terms of
              the Meta Platform Terms and Developer Policies.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium text-th-accent mb-3">5. User Rights</h2>
            <p className="leading-relaxed text-sm">
              Because the App is operated solely by its owner and does not
              process third-party user data, no data subject rights (access,
              deletion, rectification, or portability) apply to third-party
              users under the App&apos;s own operations. For data held by Meta
              itself, users should refer to{' '}
              <a
                href="https://www.facebook.com/policy.php"
                target="_blank"
                rel="noopener noreferrer"
                className="text-th-accent hover:text-th-accent-hover underline"
              >
                Meta&apos;s Data Policy
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium text-th-accent mb-3">6. Cookies and Tracking</h2>
            <p className="leading-relaxed text-sm">
              The App does not use cookies, tracking pixels, or any client-side
              telemetry. The App runs entirely from the operator&apos;s command line.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium text-th-accent mb-3">7. Third-Party Services</h2>
            <p className="leading-relaxed text-sm">
              The App interacts with the following third-party services,
              strictly on behalf of the operator and using credentials the
              operator owns:
            </p>
            <ul className="space-y-1.5 text-sm mt-3">
              <li>
                <span className="text-th-accent-soft mr-2">-</span>
                Meta Graph API — for publishing video content to Facebook Pages owned by the operator
              </li>
              <li>
                <span className="text-th-accent-soft mr-2">-</span>
                YouTube Data API — for publishing video content to YouTube channels owned by the operator
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-medium text-th-accent mb-3">8. Children&apos;s Privacy</h2>
            <p className="leading-relaxed text-sm">
              The App is not directed at children under 13. It does not
              knowingly collect any personal information from children.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium text-th-accent mb-3">9. Changes to This Policy</h2>
            <p className="leading-relaxed text-sm">
              This policy may be updated from time to time. Any changes will
              be reflected in the &quot;Last updated&quot; date at the top of
              this page.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium text-th-accent mb-3">10. Contact</h2>
            <p className="leading-relaxed text-sm">
              Questions about this policy can be directed to the operator
              via the contact page of this website.
            </p>
          </section>
        </div>

        <p className="text-xs text-th-dim mt-8 text-center">
          This page is a legal notice for the Story Engine Publisher application
          and is not part of the main website navigation.
        </p>
      </div>
    </div>
  );
}
