import { Link } from "react-router-dom";
import LegalPage, { type LegalSection } from "@/components/legal/LegalPage";
import { SUPPORT_EMAIL } from "@/lib/contact";

// Terms of Service (tracker T27, decision D6). First version written 29 Nov
// 2026, as the owner would (Sushma: no separate legal review planned).
// Sign up and the Google first-sign-in page ask people to agree to it.
// The 18+ account rule also follows Google's Gemini API terms: no API use in a
// service directed to, or likely to be used by, people under 18 (see T75).

const UPDATED = "29 November 2026";

const Mail = () => <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;

const SECTIONS: LegalSection[] = [
  {
    id: "agreeing",
    title: "Agreeing to these terms",
    body: (
      <p>
        By creating an account or using Globiculum, you agree to these terms. If you don't agree, please don't use the
        site. "Globiculum", "we" and "us" mean the team that runs globiculum.com; "you" means the person using it.
      </p>
    ),
  },
  {
    id: "who-can-use",
    title: "Who can use Globiculum",
    body: (
      <ul>
        <li>You must be 18 or over to create an account.</li>
        <li>
          Students under 18 may use Globiculum only with a parent or guardian, on the parent's or guardian's account. The
          parent or guardian is responsible for that use and agrees to these terms for them.
        </li>
      </ul>
    ),
  },
  {
    id: "what-it-does",
    title: "What Globiculum does",
    body: (
      <>
        <p>
          Globiculum helps families moving from a school in the United States to a school in India. You answer questions
          about a child's current learning. Globiculum compares it with the curriculum of the Indian board and grade
          they're joining, and gives you a report: how closely the two line up, the topics that may be new, and a plan
          with resources to prepare.
        </p>
        <p>
          The report uses our database of curriculum documents and an AI service (Google Gemini). We keep the database to
          the current editions we have, but boards change their syllabuses, and each school teaches in its own way.
        </p>
      </>
    ),
  },
  {
    id: "guidance",
    title: "Reports are guidance, not a guarantee",
    body: (
      <ul>
        <li>
          A Globiculum report is general guidance to help you plan. It isn't an official assessment, a test result, or
          advice from a school, a board or a qualified educator.
        </li>
        <li>
          Parts of the report are written by AI, which can be wrong or incomplete. A report is also only as accurate as
          the answers it's based on.
        </li>
        <li>
          Don't rely on a report alone for important decisions, such as which grade, board or school to choose. Check with
          the school your child will join.
        </li>
        <li>We don't promise any admission, grade or result.</li>
      </ul>
    ),
  },
  {
    id: "account",
    title: "Your account",
    body: (
      <ul>
        <li>Give accurate details and keep your password private. You're responsible for what happens on your account.</li>
        <li>If you think someone else has used your account, change your password and tell us straight away.</li>
        <li>If you sign in with Google, Google's own terms also apply to that sign-in.</li>
      </ul>
    ),
  },
  {
    id: "your-information",
    title: "Your child's information",
    body: (
      <ul>
        <li>
          Only enter details about a child if you're their parent or legal guardian, or if you're that student using
          Globiculum with your parent or guardian. Don't enter details about anyone else.
        </li>
        <li>
          Your answers and reports stay yours. You allow us to use them only to provide Globiculum to you, as our{" "}
          <Link to="/privacy">Privacy Policy</Link> describes.
        </li>
      </ul>
    ),
  },
  {
    id: "sharing",
    title: "Sharing reports",
    body: (
      <p>
        You can create a link to share a report, for example with a school or tutor. Anyone with the link can see the
        report, with your child's first name only, for 7 days. Share it only with people you trust: you're responsible for
        who you share it with.
      </p>
    ),
  },
  {
    id: "fair-use",
    title: "Using Globiculum fairly",
    body: (
      <>
        <p>Please don't:</p>
        <ul>
          <li>break the law, or use Globiculum to harm or harass anyone;</li>
          <li>try to get into accounts, data or systems that aren't yours, or get around our security;</li>
          <li>copy our curriculum database or reports in bulk, or use automated tools to collect them;</li>
          <li>overload, disrupt or reverse-engineer the service;</li>
          <li>resell Globiculum, or pretend to be someone else.</li>
        </ul>
        <p>We may suspend or close an account that breaks these rules.</p>
      </>
    ),
  },
  {
    id: "prices",
    title: "Prices and payments",
    body: (
      <p>
        Globiculum's free report costs nothing. Our <Link to="/pricing">Pricing page</Link> describes paid plans, but we
        don't take payments yet. Before you pay for anything, we'll show you the price, what's included, and how payment,
        cancellation and refunds work, and you'll need to agree to them first.
      </p>
    ),
  },
  {
    id: "content",
    title: "Our content",
    body: (
      <p>
        The Globiculum site, software and design, and our curriculum database, belong to us. Curriculum documents from
        boards and publishers belong to them; we link to them and summarise them. You may use your reports for your
        family's own use, including sharing them with schools, teachers and tutors. Please don't copy or republish other
        parts of Globiculum without our permission.
      </p>
    ),
  },
  {
    id: "changes-to-service",
    title: "Changes to Globiculum",
    body: (
      <p>
        We're improving Globiculum all the time, so features may change, pause or stop. We'll try to give you notice of big
        changes. The site may sometimes be unavailable, for example during maintenance or when a service we rely on is
        busy.
      </p>
    ),
  },
  {
    id: "ending",
    title: "Ending your use",
    body: (
      <p>
        You can stop using Globiculum at any time, delete your reports in My Reports, and ask us to delete your account by
        emailing us. We may suspend or close your account if you break these terms, or if the law requires it. If we stop
        offering Globiculum, we'll tell you in advance where we can, so you can save your reports.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Our responsibility to you",
    body: (
      <ul>
        <li>
          We provide Globiculum "as is". We work to make reports accurate and the site reliable, but we can't promise that
          it will always be error-free or available.
        </li>
        <li>
          As far as the law allows, we aren't responsible for losses caused by relying on a report, or for indirect losses
          such as lost opportunities, and our total responsibility to you is limited to what you've paid us in the 12
          months before the claim.
        </li>
        <li>
          Nothing in these terms limits rights you have by law that can't be limited, including under consumer protection
          law.
        </li>
      </ul>
    ),
  },
  {
    id: "law",
    title: "Law and disputes",
    body: (
      <p>
        These terms are governed by the laws of India. If you have a problem, please contact us first and we'll try to
        sort it out. If we can't, the courts of India will decide the dispute.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: (
      <p>
        When we change these terms, we'll update the date at the top of the page. If a change is important, we'll tell you
        by email or on the site before it applies. If you keep using Globiculum after a change applies, you accept the new
        terms.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <p>
        Questions about these terms? Email <Mail />.
      </p>
    ),
  },
];

const TermsOfService = () => (
  <LegalPage
    title="Terms of Service"
    updated={UPDATED}
    intro={
      <p>
        The agreement between you and Globiculum when you use globiculum.com. Please read it with our{" "}
        <Link to="/privacy" className="font-semibold text-primary-foreground underline underline-offset-2 hover:text-mint">
          Privacy Policy
        </Link>
        , which explains how we handle your information.
      </p>
    }
    summary={[
      <>Globiculum gives guidance for a school move. It isn't an official assessment, and the AI can make mistakes.</>,
      <>You need to be 18 or over to have an account. Students under 18 use Globiculum with a parent or guardian.</>,
      <>Only enter details about a child you're the parent or legal guardian of.</>,
      <>Use the site fairly, keep your password safe, and share report links carefully.</>,
      <>The free report costs nothing, and you'll always see the price before paying for anything.</>,
    ]}
    sections={SECTIONS}
    other={{ to: "/privacy", label: "Privacy Policy" }}
  />
);

export default TermsOfService;
