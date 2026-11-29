import { Link } from "react-router-dom";
import LegalPage, { type LegalSection } from "@/components/legal/LegalPage";
import { SUPPORT_EMAIL } from "@/lib/contact";

// Privacy Policy (tracker T27, decision D6). First version written 29 Nov 2026
// from what the app does; Sushma asked for it to be written as the owner would
// (no separate legal review planned). Google's brand verification reads this
// page, so it must stay public and linked from the home page footer.
//
// GEMINI PLAN: the Gemini API key is on Google's FREE plan (29 Nov 2026), so
// Google may use what it receives to improve its products, and its reviewers
// may read it. The "free plan" paragraph in "How the AI is used" and the second
// summary line say so. When billing is turned on (paid plan), replace both with:
// Google doesn't use it to improve its products and keeps it only briefly, to
// detect abuse (Gemini API Additional Terms, Paid Services).
//
// Every sentence must stay true of the app. What it relies on:
// - The "Before we begin" card (ParentConsentStep.tsx) says the same things;
//   keep the two in step. record-consent saves time, version, IP and browser.
// - Gemini gets the answers without the child's name or the parent's email
//   (submitAssessment.ts: notesForAnalysis swaps names for "the child");
//   voice typing goes to Gemini and isn't stored (transcribe-audio).
// - Alignment % and the matches come from the curriculum database (RAG).
// - A shared link shows the first name only, for 7 days (fetch-shared-report).
// - Deleting a report in My Reports deletes it and its answers.
// - Providers: Supabase (region ap-northeast-2, Seoul), Cloudflare (site),
//   Google (Gemini, Google sign-in), Resend (send-report-email).
// - No analytics, ads or trackers; no payments; Google profile picture unused.
// - Child answers are in sessionStorage; sign-in in localStorage, or
//   sessionStorage when "Keep me signed in" is off (authSessionStorage).
// Change any of these, and change this page in the same release.

const UPDATED = "29 November 2026";

const Mail = () => <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;

const SECTIONS: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <>
        <p>
          Globiculum helps families moving from a school in the United States to a school in India. It compares what a
          child has learned with what the Indian board (such as CBSE or ICSE) expects in the grade they're joining, and
          writes a report with the gaps and a plan to close them.
        </p>
        <p>
          In this policy, "Globiculum", "we" and "us" mean the team that runs globiculum.com. "You" means the person using
          the site, usually a parent or guardian. You can reach us at <Mail />.
        </p>
      </>
    ),
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    body: (
      <>
        <h3>When you create an account</h3>
        <ul>
          <li>Your name and email address.</li>
          <li>Your password. It's stored scrambled (hashed), so no one at Globiculum can read it.</li>
          <li>When you agreed to our Terms of Service and this policy.</li>
          <li>
            If you sign in with Google, the details Google shares with us (see <a href="#google">Signing in with Google</a>).
          </li>
        </ul>

        <h3>When you fill in a form about your child</h3>
        <ul>
          <li>Your child's name, grade and age.</li>
          <li>Their school and location in the US, and the Indian board and grade they're moving to.</li>
          <li>Their subjects and how confident they are in each, the languages they know, and how they learn.</li>
          <li>Any notes you add. On the student form, what makes the student nervous about the move.</li>
        </ul>

        <h3>When you give permission</h3>
        <p>
          Before the parent form's first question, we ask you to confirm that you're the child's parent or legal guardian
          and that you agree to how we use their details. We save when you agreed, which version of the wording you saw,
          your IP address and your browser type, as a record of your permission.
        </p>

        <h3>When you use voice typing</h3>
        <p>
          If you speak an answer instead of typing it, the recording is sent to Google Gemini to turn it into text. We
          don't keep the recording.
        </p>

        <h3>When you use the site</h3>
        <p>
          Like any website, the services that run Globiculum record technical details such as your IP address, browser
          type and the pages requested. These are used to deliver the site, keep it secure and fix problems.
        </p>
        <p>We don't take payments at the moment, so we don't collect card or bank details.</p>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use it",
    body: (
      <>
        <ul>
          <li>
            <strong>To make your child's report.</strong> Your answers are compared with our curriculum database, and the
            AI uses them to write the report and plan.
          </li>
          <li>
            <strong>To keep your reports in your account,</strong> so you can open them again, compare them and retake the
            assessment.
          </li>
          <li>
            <strong>To email you</strong> a summary when a report is ready, and messages about your account, such as
            confirming your email address or resetting your password.
          </li>
          <li>
            <strong>To sign you in</strong> and keep your account secure.
          </li>
          <li>
            <strong>To answer you</strong> when you contact us, and to find and fix problems with the site.
          </li>
        </ul>
        <p>
          We use your child's details only for their report. We don't sell your information, use it for advertising, or
          build marketing profiles from it.
        </p>
        <p>
          We rely on your permission (consent) to use your child's details. You can withdraw it at any time (see{" "}
          <a href="#your-rights">Your rights and choices</a>).
        </p>
      </>
    ),
  },
  {
    id: "google",
    title: "Signing in with Google",
    body: (
      <>
        <p>
          If you choose "Continue with Google", Google shares your name, email address and profile picture with us. We use
          your name and email address to create your account, sign you in and show your name on the site. We don't use
          the profile picture.
        </p>
        <p>
          We don't ask Google for anything else: not your contacts, files, calendar or emails. We don't use information
          from Google for advertising, we don't sell it, and we share it only with the service providers below that run
          Globiculum.
        </p>
        <p>
          Globiculum's use of information received from Google APIs follows the{" "}
          <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements.
        </p>
        <p>
          You can remove Globiculum's access at any time in{" "}
          <a href="https://myaccount.google.com/connections" target="_blank" rel="noopener noreferrer">
            your Google Account
          </a>
          . Your Globiculum account stays until you ask us to delete it.
        </p>
      </>
    ),
  },
  {
    id: "ai",
    title: "How the AI is used",
    body: (
      <>
        <p>Globiculum uses Google Gemini, an AI service from Google, to write parts of the report.</p>
        <ul>
          <li>
            Gemini receives the answers it needs: grade, location, current and target curriculum, subjects and confidence,
            languages, notes and worries. It doesn't receive your child's name or your email address. If a note mentions
            your child's name, we replace it with "the child" before sending it.
          </li>
          <li>Voice typing recordings go to Gemini to be turned into text, and we don't store them.</li>
          <li>
            How your child's learning matches the Indian curriculum, and the alignment percentage, come from our own
            curriculum database, not from the AI. The AI writes the explanations and the plan.
          </li>
          <li>
            AI can make mistakes. Read the report as guidance and check important decisions with the school (see our{" "}
            <Link to="/terms#guidance">Terms of Service</Link>).
          </li>
        </ul>
        <p>
          <strong>Globiculum currently uses Gemini's free plan.</strong> Under{" "}
          <a href="https://ai.google.dev/gemini-api/terms" target="_blank" rel="noopener noreferrer">
            Google's terms for that plan
          </a>
          , Google may use what it receives (the answers and recordings above, without your child's name or your email
          address) to improve its products and AI, and people at Google may read it to check quality, after it has been
          separated from our account. So please don't put anything in the notes that you wouldn't want someone else to
          read, such as health details.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Who we share it with",
    body: (
      <>
        <p>We share information only with the services that run Globiculum for us, and only what each one needs:</p>
        <ul>
          <li>
            <strong>Supabase</strong> stores the database, runs sign-in and runs our server code. Its servers for
            Globiculum are in Seoul, South Korea.
          </li>
          <li>
            <strong>Cloudflare</strong> delivers the website to your browser.
          </li>
          <li>
            <strong>Google</strong> runs Gemini (above) and, if you use it, Google sign-in.
          </li>
          <li>
            <strong>Resend</strong> sends the email summary when a report is ready.
          </li>
        </ul>
        <p>They may use it only to provide their service to us.</p>
        <p>Other people see your information only if:</p>
        <ul>
          <li>
            <strong>You share a report link.</strong> Anyone with the link sees that report, with your child's first name
            only, for 7 days.
          </li>
          <li>
            <strong>The law requires it,</strong> for example a court order, or it's needed to protect someone's safety.
          </li>
          <li>
            <strong>Globiculum changes hands.</strong> If Globiculum is merged with or sold to another organisation, your
            information would move with it, and this policy would still apply to it.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <>
        <p>
          Globiculum accounts are for adults. A parent or guardian creates the account and, before the parent form's first
          question, confirms they are the child's parent or legal guardian and gives permission to use the child's
          details.
        </p>
        <p>
          Students under 18 should use Globiculum with a parent or guardian, on the parent's or guardian's account. If we
          learn that someone under 18 has created an account without a parent or guardian, we'll delete it. If you think
          this has happened, please <a href="#contact">contact us</a>.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "Where it's stored, and for how long",
    body: (
      <ul>
        <li>
          Your account, your child's profile and your reports are stored on Supabase's servers in Seoul, South Korea. Some
          of the services above, such as Google and Resend, process information in the United States and other countries.
        </li>
        <li>We keep your account and reports for as long as your account is open.</li>
        <li>
          When you delete a report in My Reports, the report and the answers saved with it are deleted for good, and any
          link to it stops working.
        </li>
        <li>When you ask us to delete your account, we delete it, your child's profile and all your reports within 30 days.</li>
        <li>We keep the record of your permission for as long as the law needs us to be able to show that it was given.</li>
        <li>Technical records kept by our hosting services are deleted after a short time.</li>
      </ul>
    ),
  },
  {
    id: "security",
    title: "Keeping it safe",
    body: (
      <>
        <ul>
          <li>
            Everything between your browser and Globiculum is encrypted (HTTPS), and the database is encrypted where it's
            stored.
          </li>
          <li>Database access rules mean each account can read only its own reports.</li>
          <li>Passwords are stored hashed, never as plain text.</li>
          <li>The AI never receives your child's name or your email address.</li>
          <li>Report links show your child's first name only and stop working after 7 days.</li>
          <li>Only the few people who run Globiculum can access the database, and only to operate and support it.</li>
        </ul>
        <p>
          No system is perfectly secure. If a breach affects your information, we'll tell you and the authorities as the
          law requires.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and browser storage",
    body: (
      <>
        <p>We don't use advertising or analytics cookies, and there are no trackers on Globiculum.</p>
        <p>Your browser stores two things so the site works:</p>
        <ul>
          <li>
            Your sign-in, so you stay logged in. If you untick "Keep me signed in", it's forgotten when you close the
            browser tab.
          </li>
          <li>
            The form you're filling in, so refreshing the page doesn't lose your answers. It's kept in that browser tab
            only, and cleared when you close it.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights and choices",
    body: (
      <>
        <p>You can:</p>
        <ul>
          <li>
            <strong>See your information.</strong> Your reports are in My Reports. For a copy of everything we hold about
            you, email us.
          </li>
          <li>
            <strong>Correct it.</strong> Retake the assessment with the right answers, or email us to fix your account
            details.
          </li>
          <li>
            <strong>Delete it.</strong> Delete reports yourself in My Reports, or email us to delete your whole account.
          </li>
          <li>
            <strong>Withdraw your permission.</strong> Email us, and we'll stop using your child's details and delete
            them. This doesn't affect what was done before you withdrew it.
          </li>
          <li>
            <strong>Nominate someone</strong> to use these rights for you if you die or become unable to.
          </li>
          <li>
            <strong>Complain.</strong> Email us first, and we'll reply within 30 days. In India you can also complain to
            the Data Protection Board of India; elsewhere, to your local data protection authority.
          </li>
        </ul>
        <p>
          We'll ask you to confirm a request from the email address on your account, so no one else can ask for your
          information.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        When we change this policy, we'll update the date at the top of the page. If a change is important, we'll tell you
        by email or on the site before it applies. If it changes how we use your child's details, we'll ask for your
        permission again.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <p>
        For questions about this policy or your information, or to use any of your rights, email <Mail />.
      </p>
    ),
  },
];

const PrivacyPolicy = () => (
  <LegalPage
    title="Privacy Policy"
    updated={UPDATED}
    intro={
      <p>
        What Globiculum collects when you use globiculum.com, why, who else handles it, and what you can do about it.
        Parents and guardians use Globiculum, so we've written it for you.
      </p>
    }
    summary={[
      <>We use your child's details only to make their curriculum transition report, which is kept in your account.</>,
      <>
        Google Gemini, the AI we use, reads the answers without your child's name or your email address. On Gemini's free
        plan, which we use now, Google may also use them to improve its AI (see{" "}
        <a href="#ai">How the AI is used</a>).
      </>,
      <>We don't sell your information, show ads, or use advertising or analytics trackers.</>,
      <>You can delete a report at any time in My Reports, and ask us to delete your whole account.</>,
      <>
        Questions? Email <Mail />.
      </>,
    ]}
    sections={SECTIONS}
    other={{ to: "/terms", label: "Terms of Service" }}
  />
);

export default PrivacyPolicy;
