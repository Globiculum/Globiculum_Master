import type { Page } from "@playwright/test";
import { expect, openParentFormFirstQuestion, signIn, test } from "./fixtures";
import { PARENT_A, PASSWORD } from "./testData";

// The parent form's journey: an account first, progress counted from the
// answers, Previous Learning asked last, a refresh reopening the same card,
// and the Academic step one section at a time.

const progress = (page: Page) => page.getByRole("progressbar", { name: "Answers given" });
const nextButton = (page: Page) => page.getByRole("button", { name: "Next", exact: true });
// A step's summary (or last card) names the step it continues to; there is no
// page-level Continue / Previous bar any more.
const continueTo = (page: Page, step: string) => page.getByRole("button", { name: `Continue to ${step}`, exact: true });
// An earlier step in "Your Process" (a button since 1 Dec), and a card's own
// "Back to <step>" (the last match: the stepper sits above the cards).
const stepperStep = (page: Page, step: string) =>
  page.getByRole("list", { name: "Assessment progress" }).getByRole("button", { name: `Back to ${step}`, exact: true });
const cardBackTo = (page: Page, step: string) => page.getByRole("button", { name: `Back to ${step}`, exact: true }).last();
// A step's panel on the left (desktop; the same pattern in every step since
// 1 Dec, replacing the Academic step's chips), and the item open in it.
const stepPanel = (page: Page, name: string) => page.getByRole("navigation", { name });
const openItem = (page: Page, name: string) => stepPanel(page, name).locator('[aria-current="step"]');
const ACADEMIC = "Academic path progress";
const cardTitle = (page: Page, title: string | RegExp) => page.locator("#main-content h4", { hasText: title });

async function openParentForm(page: Page) {
  await signIn(page, PARENT_A);
  await openParentFormFirstQuestion(page);
}

async function answerNameAndStage(page: Page) {
  await page.locator("#parent-child-first-name").fill("Asha");
  await page.locator("#parent-child-last-name").fill("Rao");
  await nextButton(page).click();
  await page.getByRole("radio", { name: /^Elementary/ }).click();
  await expect(cardTitle(page, "What grade is your child in?")).toBeVisible();
}

/** Grade 4 in California on the regular US curriculum, moving to CBSE in the same grade. */
async function answerSchoolUpToPreviousLearning(page: Page) {
  await answerNameAndStage(page);
  await page.getByRole("radio", { name: "4", exact: true }).click();
  await page.getByRole("radio", { name: /^United States/ }).click();
  await page.locator("#parent-us-state").click();
  await page.getByRole("option", { name: "California (CA)" }).click();
  await page.getByRole("radio", { name: /^California State Curriculum/ }).click();
  await page.getByRole("radio", { name: /^CBSE/ }).click();
  await page.getByRole("radio", { name: /^Same Grade/ }).click();
  await page.getByRole("radio", { name: /^3.6 months/ }).click();
  await expect(cardTitle(page, "Did your child attend an Indian school before?")).toBeVisible();
}

/** Answers every subject card (Strong), skipping "Any other subjects?", until the summary shows. */
async function answerAllSubjects(page: Page, summaryTitle: string) {
  const strong = page.getByRole("radio", { name: /^Strong/ });
  const summary = page.getByRole("heading", { name: summaryTitle });
  const skipOther = page.getByRole("button", { name: "Skip, none to add" });
  for (let i = 0; i < 40; i++) {
    await expect(strong.or(summary).or(skipOther).first()).toBeVisible();
    if (await summary.isVisible()) return;
    if (await skipOther.isVisible()) {
      await skipOther.click();
      await expect(skipOther).toHaveCount(0); // gone once the card has moved on
      continue;
    }
    const subject = (await page.locator("#main-content h4").first().innerText()).trim();
    await strong.click();
    await expect(page.locator("#main-content h4").filter({ hasText: new RegExp(`^${subject.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`) })).toHaveCount(0);
  }
  throw new Error(`${summaryTitle} never showed`);
}

test("Get Free Report while signed out asks for an account first, then opens the form", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Get Free Report" }).first().click();
  // Most people arriving this way are new: Sign up opens, and its Log in link
  // keeps the way back to the form.
  await expect(page).toHaveURL(/\/signup\?next=%2Fbegin-journey$/);
  await expect(page.getByRole("heading", { name: "Create your account" })).toBeVisible();

  await page.getByRole("link", { name: "Log in" }).click();
  await expect(page).toHaveURL(/\/login\?next=%2Fbegin-journey$/);
  await page.locator("#signin-email").fill(PARENT_A.email);
  await page.locator("#signin-password").fill(PASSWORD);
  await page.locator("#signin-password").press("Enter");
  await expect(page).toHaveURL(/\/begin-journey$/);
  await expect(page.getByText("Choose Your")).toBeVisible();
});

test("the School step starts at 0%, grows with answers, and asks Previous Learning last", async ({ page }) => {
  await openParentForm(page);
  await expect(progress(page)).toHaveAttribute("aria-valuenow", "0");
  // Not shown under the first card any more.
  await expect(page.getByText("Did your child attend an Indian school before?")).toHaveCount(0);

  await answerSchoolUpToPreviousLearning(page);
  await expect(progress(page)).toHaveAttribute("aria-valuenow", "33"); // School done, two steps to go
  // Marked optional right after the title, not in the hint line.
  await expect(cardTitle(page, "Did your child attend an Indian school before?")).toContainText("Optional");
  await expect(page.getByText("If yes, add each school with its grades and curriculum.")).toBeVisible();

  // Yes shows the first school's row at once, with only the grades before Grade 4.
  await page.getByRole("radio", { name: "Yes", exact: true }).click();
  await page.locator("#edu-history-from-0").click();
  await expect(page.getByRole("option")).toHaveText(["KG", "Grade 1", "Grade 2", "Grade 3"]);
  await page.getByRole("option", { name: "Grade 1" }).click();
  await page.locator("#edu-history-to-0").click();
  await expect(page.getByRole("option")).toHaveText(["Grade 1", "Grade 2", "Grade 3"]);
  await page.getByRole("option", { name: "Grade 3" }).click();
  // Next waits for the row to be complete.
  await expect(nextButton(page)).toBeDisabled();
  await page.locator("#edu-history-curriculum-0").click();
  await page.getByRole("option", { name: "CBSE" }).click();
  await nextButton(page).click();

  await expect(page.getByRole("heading", { name: "School profile is ready." })).toBeVisible();
  await expect(page.getByText("Yes · CBSE Grade 1–Grade 3")).toBeVisible();
  await expect(progress(page)).toHaveAttribute("aria-valuenow", "33");

  // An answered question in the panel opens its card, like the summary's pencil.
  await stepPanel(page, "Parent school profile progress").getByRole("button", { name: "Grade", exact: true }).click();
  await expect(cardTitle(page, "What grade is your child in?")).toBeVisible();
  await page.getByRole("radio", { name: "4", exact: true }).click();
  await expect(page.getByRole("heading", { name: "School profile is ready." })).toBeVisible();
});

test("a refresh warns first, then reopens the form on the card the parent was on", async ({ page }) => {
  await openParentForm(page);
  await answerNameAndStage(page);

  const dialogs: string[] = [];
  page.on("dialog", (dialog) => {
    dialogs.push(dialog.type());
    void dialog.accept();
  });
  await page.reload();

  expect(dialogs).toEqual(["beforeunload"]);
  await expect(page.getByText("Welcome back.")).toBeVisible();
  await expect(cardTitle(page, "What grade is your child in?")).toBeVisible();
  await expect(page.locator("#parent-child-first-name")).toHaveCount(0);
});

test("the Academic step opens one section at a time, then Learning Profile asks two cards", async ({ page }) => {
  test.setTimeout(120_000); // answers two whole steps, card by card
  await openParentForm(page);
  await answerSchoolUpToPreviousLearning(page);
  await page.getByRole("radio", { name: "No", exact: true }).click();
  await expect(page.getByRole("heading", { name: "School profile is ready." })).toBeVisible();
  await expect(page.getByRole("button", { name: "Continue", exact: true })).toHaveCount(0); // no page-level bar
  await continueTo(page, "Academic Path").click();

  // The step's panel, as on the School step (no chips above the cards any more).
  await expect(openItem(page, ACADEMIC)).toHaveText("Core subjects");
  await expect(page.getByRole("list", { name: "Academic Path sections" })).toHaveCount(0);
  // A later section stays closed until the core subjects are answered.
  await expect(stepPanel(page, ACADEMIC).getByRole("button")).toHaveCount(0);
  // The first card's Back returns to the School step's summary.
  await expect(cardBackTo(page, "School Profile")).toBeVisible();
  await expect(page.getByRole("button", { name: "Back to School Profile", exact: true })).toHaveCount(2); // and the stepper

  await answerAllSubjects(page, "Core subjects are ready.");
  await nextButton(page).click();
  if ((await openItem(page, ACADEMIC).textContent()) === "Electives") {
    await answerAllSubjects(page, "Electives are ready.");
    await nextButton(page).click();
  }

  await expect(openItem(page, ACADEMIC)).toHaveText("Indian & foreign languages");
  await expect(cardTitle(page, "Which Indian languages does your child know?")).toBeVisible();
  // Back on a section's first card returns to the section before it.
  await page.getByRole("button", { name: "Back", exact: true }).click();
  await expect(openItem(page, ACADEMIC)).not.toHaveText("Indian & foreign languages");
  await nextButton(page).click();

  await page.getByRole("button", { name: "Skip, knows none" }).click();
  await page.getByRole("button", { name: "Skip, not studying one" }).click();
  await expect(page.getByRole("heading", { name: "Language Exposure is ready" })).toBeVisible();
  await nextButton(page).click();

  await expect(openItem(page, ACADEMIC)).toHaveText("Overall performance");
  await expect(nextButton(page)).toBeDisabled();

  // The panel opens any section already reached, back or forward.
  await stepPanel(page, ACADEMIC).getByRole("button", { name: "Core subjects" }).click();
  await expect(page.getByRole("heading", { name: "Core subjects are ready." })).toBeVisible();
  await stepPanel(page, ACADEMIC).getByRole("button", { name: "Overall performance" }).click();
  await expect(openItem(page, ACADEMIC)).toHaveText("Overall performance");

  // From deep inside the step, one tap on "Your Process" goes back to the School
  // step (not Back through every card), and Continue there reopens Academic
  // where the parent left off.
  await expect(stepperStep(page, "Academic Path")).toHaveCount(0); // only earlier steps are buttons
  await stepperStep(page, "School Profile").click();
  await expect(page.getByRole("heading", { name: "School profile is ready." })).toBeVisible();
  await continueTo(page, "Academic Path").click();
  await expect(openItem(page, ACADEMIC)).toHaveText("Overall performance");

  await page.getByRole("radio", { name: "On Track" }).click();
  await nextButton(page).click(); // last section for an elementary child: the step's summary

  // The Academic summary, like the School one: the panel of sections on the
  // left, a row per section with a pencil on the right.
  await expect(page.getByRole("heading", { name: "Academic path is ready." })).toBeVisible();
  await expect(stepPanel(page, ACADEMIC)).toContainText("Overall performance");
  await expect(openItem(page, ACADEMIC)).toHaveCount(0); // every section done, none open
  await expect(page.getByRole("button", { name: /Overall Performance\s*On Track/ })).toBeVisible();
  await expect(page.getByRole("button", { name: /Languages\s*None/ })).toBeVisible();
  // A pencil opens that section; its Next comes straight back to the summary.
  await page.getByRole("button", { name: /Overall Performance\s*On Track/ }).click();
  await page.getByRole("radio", { name: "Above Average" }).click();
  await nextButton(page).click();
  await expect(page.getByRole("button", { name: /Overall Performance\s*Above Average/ })).toBeVisible();
  await continueTo(page, "Learning Profile").click();

  await expect(cardTitle(page, "How does your child learn best?")).toBeVisible();
  await expect(progress(page)).toHaveAttribute("aria-valuenow", "66");
  // Back on the step's first card reopens the Academic summary.
  await cardBackTo(page, "Academic Path").click();
  await expect(page.getByRole("heading", { name: "Academic path is ready." })).toBeVisible();
  await continueTo(page, "Learning Profile").click();

  // Learning Profile: learning style, then the optional notes. Biggest
  // Concerns and Preferred Support are no longer asked (removed 23 Nov).
  await expect(openItem(page, "Learning profile progress")).toHaveText("How your child learns");
  await page.getByRole("checkbox", { name: /visually through diagrams/ }).click();
  await expect(progress(page)).toHaveAttribute("aria-valuenow", "100");
  await nextButton(page).click();
  await expect(openItem(page, "Learning profile progress")).toHaveText("Additional notes");
  await page.getByRole("button", { name: "Skip, no notes" }).click();

  await expect(page.getByText("Asha's Review")).toBeVisible();
  await expect(page.getByText("Biggest Concerns")).toHaveCount(0);
  await expect(page.getByText("Preferred Support")).toHaveCount(0);
});

test("the student form gets the same journey: one question or section at a time, Previous Learning last", async ({ page }) => {
  test.setTimeout(120_000); // answers the whole form, card by card
  await signIn(page, PARENT_A);
  await page.goto("/student-assessment");
  await expect(page.locator("#student-first-name")).toBeVisible();
  await expect(progress(page)).toHaveAttribute("aria-valuenow", "0");
  await expect(page.getByText("Did you attend an Indian school before?")).toHaveCount(0);

  // School: one card at a time, Previous Learning last and marked optional.
  await page.locator("#student-first-name").fill("Asha");
  await page.locator("#student-last-name").fill("Rao");
  await nextButton(page).click();
  await page.getByRole("radio", { name: /^Elementary/ }).click();
  await page.getByRole("radio", { name: "4", exact: true }).click();
  await page.getByRole("radio", { name: /^United States/ }).click();
  await page.locator("#us-state").click();
  await page.getByRole("option", { name: "California (CA)" }).click();
  await page.getByRole("radio", { name: /^California State Curriculum/ }).click();
  await page.getByRole("radio", { name: /^CBSE/ }).click();
  await page.getByRole("radio", { name: /^Same Grade/ }).click();
  await page.getByRole("radio", { name: /^3.6 months/ }).click();
  await expect(cardTitle(page, "Did you attend an Indian school before?")).toContainText("Optional");
  await page.getByRole("radio", { name: "Yes", exact: true }).click();
  await expect(page.locator("#edu-history-from-0")).toBeVisible();
  await page.getByRole("radio", { name: "No", exact: true }).click();
  await expect(page.getByRole("heading", { name: "You're all set." })).toBeVisible();
  await continueTo(page, "Academic Profile").click();

  // Academic: one section at a time.
  await expect(openItem(page, ACADEMIC)).toHaveText("Core subjects");
  await expect(stepPanel(page, ACADEMIC).getByRole("button")).toHaveCount(0);
  await answerAllSubjects(page, "Core subjects are ready.");
  await nextButton(page).click();
  if ((await openItem(page, ACADEMIC).textContent()) === "Electives") {
    await answerAllSubjects(page, "Electives are ready.");
    await nextButton(page).click();
  }
  await page.getByRole("button", { name: "Skip, I know none" }).click();
  await page.getByRole("button", { name: "Skip, not studying one" }).click();
  await nextButton(page).click();
  await page.getByRole("radio", { name: "On Track" }).click();
  await nextButton(page).click(); // last section: the step's summary
  await expect(page.getByRole("heading", { name: "Your academic path is ready." })).toBeVisible();
  await continueTo(page, "Wrap-up").click();

  // Almost Done: one question per card, with the same panel on the left; the
  // notes are marked optional.
  await expect(cardTitle(page, "Which learning style suits you best?")).toBeVisible();
  await expect(cardBackTo(page, "Academic Profile")).toBeVisible();
  // "Your Process" goes straight back to the first step; a finished step opens
  // at its summary, and a finished Academic step at its own.
  await stepperStep(page, "Student Profile").click();
  await expect(page.getByRole("heading", { name: "You're all set." })).toBeVisible();
  await continueTo(page, "Academic Profile").click();
  await expect(page.getByRole("heading", { name: "Your academic path is ready." })).toBeVisible();
  await expect(stepPanel(page, ACADEMIC)).toContainText("Overall performance");
  await continueTo(page, "Wrap-up").click();
  await expect(cardTitle(page, "Which learning style suits you best?")).toBeVisible();
  await expect(openItem(page, "Wrap-up progress")).toHaveText("Learning style");
  await expect(nextButton(page)).toBeDisabled();
  await page.getByRole("checkbox", { name: /Visual Learning/ }).click();
  await nextButton(page).click();
  await page.getByRole("checkbox", { name: "Not really nervous" }).click();
  await nextButton(page).click();
  await expect(cardTitle(page, "Anything else you'd like to share?")).toContainText("Optional");
  await page.getByRole("button", { name: "Skip, no notes" }).click();

  await expect(page.getByText("Asha's Review")).toBeVisible();
  await expect(progress(page)).toHaveAttribute("aria-valuenow", "100");
});
