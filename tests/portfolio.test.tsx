import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PortfolioApp } from "@/components/PortfolioApp";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import { CaseStudyReadTracker } from "@/components/projects/CaseStudyReadTracker";
import HomePage from "@/app/page";
import ProjectCaseStudyPage from "@/app/projects/[slug]/page";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { ThemeProvider } from "@/components/ThemeProvider";
import {
  buildMailtoHref,
  profileConfig,
  SITE_DESCRIPTION,
  SITE_TITLE,
  SITE_URL,
} from "@/data/profile";
import { projects } from "@/data/projects";
import { experiences } from "@/data/experience";

function renderApp() {
  return render(
    <ThemeProvider>
      <PortfolioApp />
    </ThemeProvider>
  );
}

describe("Restructured bhavya.me portfolio (Phase 2)", () => {
  it("renders streamlined Hero, static 3-item proof row, 4-card Work section, single-list Experience with LeMiCi IQ, 3-group Skills, and clean Contact/Footer", () => {
    const { container } = renderApp();

    // Primary nav: Work, Experience, Skills, Contact + Resume
    const nav = screen.getByRole("navigation", { name: /primary navigation/i });
    for (const label of ["Work", "Experience", "Skills", "Contact"]) {
      expect(within(nav).getByRole("link", { name: label })).toBeInTheDocument();
    }
    expect(within(nav).getByRole("link", { name: /resume/i })).toHaveAttribute(
      "href",
      "/Bhavya_GTMResume.pdf"
    );

    // Hero content & CTAs (no Interactive Workdesk label, no Instagram in hero)
    const home = screen.getByRole("region", { name: profileConfig.heroHeadline });
    expect(within(home).getByRole("link", { name: /see the su app case study/i })).toHaveAttribute(
      "href",
      "/projects/su-app-retention"
    );
    expect(within(home).getByRole("link", { name: /^resume$/i })).toHaveAttribute(
      "href",
      "/Bhavya_GTMResume.pdf"
    );
    expect(screen.queryByText(/interactive workdesk/i)).not.toBeInTheDocument();
    expect(within(home).queryByRole("link", { name: /instagram/i })).not.toBeInTheDocument();

    // Static 3-item proof row
    const proof = screen.getByTestId("proof-row");
    expect(within(proof).getByText("+11%")).toBeInTheDocument();
    expect(within(proof).getByText("₹12 Cr+")).toBeInTheDocument();
    expect(within(proof).getByText("₹7 Lakhs")).toBeInTheDocument();

    // Work section order: SU App lead, StudyDeck 2.0, AgriGyan, Customer Intelligence
    const work = screen.getByRole("region", { name: /case studies/i });
    const workLinks = within(work).getAllByRole("link");
    expect(workLinks.map((a) => a.getAttribute("href"))).toEqual([
      "/projects/su-app-retention",
      "/projects/studydeck-relaunch",
      "/projects/agrigyan-mvp",
      "/projects/customer-intelligence",
    ]);
    expect(within(work).getByText(/public e-commerce dataset \(REES46\)/i)).toBeInTheDocument();

    // Experience: single visible list, NO tabs, includes LeMiCi IQ
    const exp = screen.getByRole("region", { name: /roles and leadership/i });
    expect(within(exp).queryByRole("tab")).not.toBeInTheDocument();
    expect(experiences).toHaveLength(5);
    expect(within(exp).getByText("LeMiCi IQ")).toBeInTheDocument();
    expect(within(exp).getByText(/1,518 funding rounds/i)).toBeInTheDocument();

    // Skills: 3 groups
    const skills = screen.getByRole("region", { name: /what i work with/i });
    for (const heading of ["Product", "Growth and GTM", "Data"]) {
      expect(within(skills).getByRole("heading", { name: heading })).toBeInTheDocument();
    }

    // Contact: no phone, no Instagram, no form, mailto link
    const contact = screen.getByRole("region", {
      name: /hiring a product, growth or founder's office intern\?/i,
    });
    expect(within(contact).queryByText(/9530382520/)).not.toBeInTheDocument();
    expect(within(contact).queryByRole("link", { name: /instagram/i })).not.toBeInTheDocument();
    expect(within(contact).queryByRole("button", { name: /compose email/i })).not.toBeInTheDocument();
    expect(within(contact).getByRole("link", { name: profileConfig.email })).toHaveAttribute(
      "href",
      expect.stringMatching(/^mailto:/)
    );

    // Footer: Instagram + Play Tetris link
    const footer = screen.getByRole("contentinfo");
    expect(within(footer).getByRole("link", { name: /play tetris/i })).toHaveAttribute("href", "/play");
    expect(within(footer).getByRole("link", { name: /instagram/i })).toBeInTheDocument();

    // No Tetris canvas on homepage, no TargetCursor, no opacity-0 hiding
    expect(container.querySelector("canvas")).toBeNull();
    expect(screen.queryByTestId("target-cursor")).not.toBeInTheDocument();
    expect(container.querySelector(".opacity-0:not(button)")).toBeNull();

    expect(buildMailtoHref(profileConfig.email, "Hi")).toBe(
      `mailto:${profileConfig.email}?subject=Hi`
    );
    expect(SITE_URL).toBe("https://www.bhavya.me");
    expect(SITE_TITLE).toMatch(/APM/);
    expect(SITE_TITLE).toMatch(/Founder's Office/);
    expect(SITE_DESCRIPTION).toMatch(/internship/i);
  });

  it("toggles light/dark theme via header button and desk window", () => {
    renderApp();
    fireEvent.click(screen.getByRole("button", { name: /^switch to dark mode$/i }));
    expect(document.documentElement.getAttribute("data-theme")).toBe("night");
    fireEvent.click(
      screen.getByRole("button", { name: /bits clock tower window — switch to light mode/i })
    );
    expect(document.documentElement.getAttribute("data-theme")).toBe("day");
  });

  it("emits valid JSON-LD without phone number and clean robots/sitemap", async () => {
    expect(robots().sitemap).toBe("https://www.bhavya.me/sitemap.xml");
    expect(sitemap()).toHaveLength(1 + projects.length);

    const { container: homeContainer } = render(
      <ThemeProvider>
        <HomePage />
      </ThemeProvider>
    );
    const homeRaw = homeContainer.querySelector('script[type="application/ld+json"]')!.textContent!;
    expect(homeRaw).not.toContain("9530382520");
    const homeGraph = JSON.parse(homeRaw)["@graph"] as Array<Record<string, unknown>>;
    expect(homeGraph.map((n) => n["@type"])).toEqual(
      expect.arrayContaining(["ProfilePage", "Person", "WebSite", "ItemList"])
    );

    const caseElement = await ProjectCaseStudyPage({
      params: Promise.resolve({ slug: "customer-intelligence" }),
    });
    const { container: projectContainer } = render(
      <ThemeProvider>{caseElement}</ThemeProvider>
    );
    const projectGraph = JSON.parse(
      projectContainer.querySelector('script[type="application/ld+json"]')!.textContent!
    )["@graph"] as Array<Record<string, unknown>>;
    expect(projectGraph.map((n) => n["@type"])).toEqual(
      expect.arrayContaining(["CreativeWork", "BreadcrumbList"])
    );
  });

  it("mounts analytics trackers safely without throwing and tags resume/case/contact triggers", () => {
    const origScrollHeight = Object.getOwnPropertyDescriptor(document.documentElement, "scrollHeight");
    Object.defineProperty(document.documentElement, "scrollHeight", { value: 1000, configurable: true });
    const spy = vi.spyOn(window, "addEventListener");
    try {
      const { container } = render(
        <ThemeProvider>
          <AnalyticsTracker />
          <CaseStudyReadTracker slug="su-app-retention" />
          <PortfolioApp />
        </ThemeProvider>
      );
      expect(container.querySelector('[data-analytics-resume="nav"]')).toBeInTheDocument();
      expect(container.querySelector('[data-analytics-resume="hero"]')).toBeInTheDocument();
      expect(container.querySelector('[data-analytics-case="su-app-retention"]')).toBeInTheDocument();
      expect(container.querySelector('[data-analytics-contact="email"]')).toBeInTheDocument();
      expect(container.querySelector('[data-analytics-contact="linkedin"]')).toBeInTheDocument();
      fireEvent.click(container.querySelector('[data-analytics-resume="hero"]')!);
      expect(spy).toHaveBeenCalledWith("scroll", expect.any(Function), { passive: true });
    } finally {
      spy.mockRestore();
      if (origScrollHeight) Object.defineProperty(document.documentElement, "scrollHeight", origScrollHeight);
    }
  });
});
