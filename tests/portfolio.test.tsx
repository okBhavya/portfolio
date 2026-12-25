import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PortfolioApp } from "@/components/PortfolioApp";
import HomePage from "@/app/page";
import ProjectCaseStudyPage from "@/app/projects/[slug]/page";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { ThemeProvider } from "@/components/ThemeProvider";
import { buildMailtoHref, profileConfig, SITE_DESCRIPTION, SITE_URL } from "@/data/profile";
import { projects } from "@/data/projects";
import { experiences } from "@/data/experience";

function renderApp() {
  return render(
    <ThemeProvider>
      <PortfolioApp />
    </ThemeProvider>
  );
}

describe("Phase 1 bug fixes", () => {
  it("renders visible content immediately with no TargetCursor, no AnimatedCounter 0s, and mailto email links", () => {
    const { container } = renderApp();

    expect(screen.queryByTestId("target-cursor")).not.toBeInTheDocument();
    expect(container.querySelector(".opacity-0:not(button)")).toBeNull();
    expect(screen.queryByText(/0\+ Workflows/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Send a Quick Note/i)).not.toBeInTheDocument();

    const contact = screen.getByRole("region", { name: /need someone who talks/i });
    const emailLink = within(contact).getByRole("link", { name: profileConfig.email });
    expect(emailLink).toHaveAttribute("href", expect.stringMatching(/^mailto:/));
    expect(buildMailtoHref(profileConfig.email, "Hi")).toBe(
      `mailto:${profileConfig.email}?subject=Hi`
    );

    const openBtns = screen.queryAllByRole("button", { name: /open case study/i });
    expect(openBtns).toHaveLength(0);

    expect(SITE_URL).toBe("https://www.bhavya.me");
    expect(projects).toHaveLength(4);
    expect(experiences).toHaveLength(4);
  });

  it("links case study cards directly to /projects/[slug]", async () => {
    renderApp();
    const caseSection = screen.getByRole("region", {
      name: /launches, retention work, and user data/i,
    });
    const studyLink = await within(caseSection).findByRole("link", {
      name: /studydeck 2\.0/i,
    });
    expect(studyLink).toHaveAttribute("href", "/projects/studydeck-relaunch");
  });

  it("emits valid JSON-LD on / and /projects/[slug]", async () => {
    expect(SITE_DESCRIPTION).not.toMatch(/\bIntern\b/i);
    expect(robots().sitemap).toBe("https://www.bhavya.me/sitemap.xml");
    expect(sitemap()).toHaveLength(1 + projects.length);

    const { container: homeContainer } = render(
      <ThemeProvider>
        <HomePage />
      </ThemeProvider>
    );
    const homeGraph = JSON.parse(
      homeContainer.querySelector('script[type="application/ld+json"]')!.textContent!
    )["@graph"] as Array<Record<string, unknown>>;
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

  it("toggles themes from header and Workdesk window hotspot", () => {
    renderApp();
    fireEvent.click(screen.getByRole("button", { name: /switch to dark mode/i }));
    expect(document.documentElement.getAttribute("data-theme")).toBe("night");
    fireEvent.click(screen.getByRole("button", { name: /switch to light mode/i }));
    expect(document.documentElement.getAttribute("data-theme")).toBe("day");

    const playgroundEl = document.getElementById("playground");
    const scrollSpy = vi.fn();
    playgroundEl!.scrollIntoView = scrollSpy;
    fireEvent.click(screen.getByRole("button", { name: /mini console - play tetris/i }));
    expect(scrollSpy).toHaveBeenCalled();
  });
});
