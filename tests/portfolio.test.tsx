import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PortfolioApp } from "@/components/PortfolioApp";
import HomePage from "@/app/page";
import ProjectCaseStudyPage from "@/app/projects/[slug]/page";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { ThemeProvider } from "@/components/ThemeProvider";
import { TargetCursor } from "@/components/TargetCursor";
import { animateCount } from "@/components/AnimatedCounter";
import {
  buildMailtoHref,
  sanitizeField,
} from "@/components/sections/ContactSection";
import { profileConfig, SITE_DESCRIPTION, SITE_URL } from "@/data/profile";
import { projects } from "@/data/projects";
import { experiences } from "@/data/experience";

function renderApp() {
  return render(
    <ThemeProvider>
      <PortfolioApp />
    </ThemeProvider>
  );
}

describe("Bhavya Gupta Product & GTM Portfolio", () => {
  it("renders floating Workdesk without boxes, unboxed Hero icons, and 5-metric proof strip", () => {
    renderApp();

    const nav = screen.getByRole("navigation", { name: /primary navigation/i });
    expect(within(nav).getByText("Bhavya Gupta")).toBeInTheDocument();
    for (const label of ["Work", "Experience", "Playbook", "Contact"]) {
      expect(within(nav).getByRole("link", { name: label })).toBeInTheDocument();
    }

    const resumeNavLink = within(nav).getByRole("link", {
      name: /open bhavya gupta resume pdf/i,
    });
    expect(resumeNavLink).toHaveAttribute("href", "/Bhavya_GTMResume.pdf");

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      profileConfig.heroHeadline
    );
    expect(
      screen.getByText(/Final-year CSE student at BITS Pilani/i)
    ).toBeInTheDocument();

    // Pillar cards render color-coded vertical strips without boxed icon wrappers
    const pillarsSection = screen.getByRole("region", {
      name: /what i actually do on a team/i,
    });
    expect(pillarsSection.innerHTML).toContain("bg-[var(--accent-green)]");
    expect(pillarsSection.innerHTML).toContain("bg-[var(--accent-blue)]");
    expect(pillarsSection.innerHTML).toContain("bg-[var(--accent-orange)]");

    expect(
      screen.queryByText(/open to gtm, growth & forward deployed roles/i)
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /see case studies/i })
    ).not.toBeInTheDocument();

    // Unboxed Interactive Workdesk label
    const deskLabel = screen.getByText(/interactive workdesk/i).closest("p");
    expect(deskLabel?.className).not.toContain("border");

    // Centered Hero icon-only logo links without bordered boxes
    const heroSocials = screen.getByRole("navigation", {
      name: /hero social links/i,
    });
    const heroLinks = within(heroSocials).getAllByRole("link");
    expect(heroLinks).toHaveLength(4);
    for (const link of heroLinks) {
      expect(link.className).not.toContain("saas-btn-secondary");
    }
    expect(
      within(heroSocials).getByRole("link", { name: /@bhavya_g27/i })
    ).toHaveAttribute("href", "https://www.instagram.com/bhavya_g27/");

    const proofRegion = screen.getByRole("region", {
      name: /key numbers across recent product, gtm, and data work/i,
    });
    expect(proofRegion.className).toContain("proof-marquee-viewport");
    expect(
      within(proofRegion).getByRole("link", { name: /₹12 Cr\+/i })
    ).toHaveAttribute("href", "#case-studies");
    expect(
      within(proofRegion).getByRole("link", { name: /42\.4M/i })
    ).toHaveAttribute("href", "/projects/customer-intelligence");

    expect(projects).toHaveLength(4);
    expect(experiences).toHaveLength(4);
    expect(SITE_URL).toBe("https://www.bhavya.me");
  });

  it("toggles themes from header and Workdesk window hotspot, and opens Desk popovers", async () => {
    renderApp();
    expect(document.documentElement.getAttribute("data-theme")).not.toBe(
      "night"
    );

    fireEvent.click(screen.getByRole("button", { name: /switch to dark mode/i }));
    expect(document.documentElement.getAttribute("data-theme")).toBe("night");

    fireEvent.click(screen.getByRole("button", { name: /switch to light mode/i }));
    expect(document.documentElement.getAttribute("data-theme")).toBe("day");

    fireEvent.click(
      screen.getByRole("button", { name: /switch to night theme/i })
    );
    expect(document.documentElement.getAttribute("data-theme")).toBe("night");

    fireEvent.click(screen.getByRole("button", { name: /switch to day theme/i }));
    expect(document.documentElement.getAttribute("data-theme")).toBe("day");

    // Clicking Mini Console hotspot scrolls directly to #playground (Tetris)
    const playgroundEl = document.getElementById("playground");
    expect(playgroundEl).not.toBeNull();
    const scrollSpy = vi.fn();
    playgroundEl!.scrollIntoView = scrollSpy;
    fireEvent.click(
      screen.getByRole("button", { name: /mini console - play tetris/i })
    );
    expect(scrollSpy).toHaveBeenCalled();

    // Clicking Lenovo Laptop hotspot opens contextual Desk popover
    fireEvent.click(
      screen.getByRole("button", { name: /lenovo laptop/i })
    );
    const deskDialog = await screen.findByRole("dialog", {
      name: /product, gtm & data stack/i,
    });
    fireEvent.click(within(deskDialog).getByRole("button", { name: /close desk note/i }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("clamps AnimatedCounter rAF timestamps to [0, 1] and avoids negative overshoot", () => {
    const queue = new Map<number, FrameRequestCallback>();
    let nextId = 1;
    const emitted: number[] = [];

    const cancel = animateCount(
      17,
      1000,
      (val) => emitted.push(val),
      (cb) => {
        const id = nextId++;
        queue.set(id, cb);
        return id;
      },
      (id) => {
        queue.delete(id);
      }
    );

    const flushNext = (ts: number) => {
      const next = queue.entries().next();
      if (next.done) return;
      const [id, cb] = next.value;
      queue.delete(id);
      cb(ts);
    };

    flushNext(5000);
    flushNext(4500);
    flushNext(5500);
    flushNext(8500);

    expect(emitted.length).toBe(4);
    expect(emitted.every((v) => v >= 0 && v <= 17)).toBe(true);
    expect(emitted[0]).toBe(0);
    expect(emitted[1]).toBe(0);
    expect(emitted[3]).toBe(17);

    cancel();
  });

  it("renders all 4 case studies with updated resume details and opens/closes modal", async () => {
    renderApp();

    const caseSection = screen.getByRole("region", {
      name: /launches, retention work, and user data/i,
    });

    // Wait for dynamic CircularCarousel chunk to mount in desktop test environment
    expect(
      await within(caseSection).findByText(projects[0].title)
    ).toBeInTheDocument();

    for (const study of projects) {
      expect(within(caseSection).getByText(study.title)).toBeInTheDocument();
    }
    expect(within(caseSection).getAllByText("₹12 Cr+").length).toBeGreaterThanOrEqual(1);
    expect(within(caseSection).getByText(/25 Farmers \(76%\)/i)).toBeInTheDocument();
    expect(within(caseSection).getByText(/82% Willingness/i)).toBeInTheDocument();

    const openBtn = within(caseSection).getByRole("button", {
      name: /open case study for studydeck 2\.0/i,
    });
    fireEvent.click(openBtn);

    const dialog = await screen.findByRole("dialog", {
      name: /studydeck 2\.0/i,
    });
    expect(
      within(dialog).getByText(/01 · Context & Problem/i)
    ).toBeInTheDocument();
    expect(
      within(dialog).getAllByText(/Timetable Creator, and Resume Building/i)
        .length
    ).toBeGreaterThanOrEqual(1);

    fireEvent.click(
      within(dialog).getByRole("button", { name: /close case study/i })
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders paper-themed Capabilities sheets and upgraded SU App cohort decision flow without slider", () => {
    renderApp();

    const playbookSection = screen.getByRole("region", {
      name: /how strategy pairs with shipping code/i,
    });

    expect(
      within(playbookSection).getByRole("heading", {
        name: /Product, Positioning & Growth/i,
      })
    ).toBeInTheDocument();
    expect(
      within(playbookSection).getByRole("heading", {
        name: /Data, AI & Technical Stack/i,
      })
    ).toBeInTheDocument();
    expect(playbookSection.innerHTML).toContain("paper-texture.webp");

    expect(within(playbookSection).queryByRole("slider")).not.toBeInTheDocument();

    const churnTab = within(playbookSection).getByRole("button", {
      name: /low-balance drop-off segment/i,
    });
    fireEvent.click(churnTab);
    expect(churnTab).toHaveAttribute("aria-pressed", "true");
    expect(within(playbookSection).getByText("At-risk wallets")).toBeInTheDocument();
    expect(
      within(playbookSection).getByText(
        /Run A\/B tests on payment nudges triggered by logistic regression/i
      )
    ).toBeInTheDocument();
  });

  it("renders 'What I've done' with Internships/Leadership tabs only, no impact badges, and unboxed KPI stats", () => {
    renderApp();

    const expSection = screen.getByRole("region", {
      name: /^what i've done$/i,
    });

    // Projects tab & impact tag pills removed
    expect(
      within(expSection).queryByRole("tab", { name: /projects/i })
    ).not.toBeInTheDocument();
    expect(
      within(expSection).queryByText(/Client Scoping & Product Rollout/i)
    ).not.toBeInTheDocument();

    // Description sits before tablist
    const subtitle = within(expSection).getByText(
      /Switch between internships and campus leadership roles/i
    );
    const tablist = within(expSection).getByRole("tablist");
    expect(
      subtitle.compareDocumentPosition(tablist) & Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();

    const leadershipTab = within(expSection).getByRole("tab", {
      name: /leadership/i,
    });
    fireEvent.click(leadershipTab);
    expect(leadershipTab).toHaveAttribute("aria-selected", "true");
    expect(
      within(expSection).getByText(/Sept 2025 – Sept 2026/i)
    ).toBeInTheDocument();
    expect(
      within(expSection).getByText(/Department of Legacy/i)
    ).toBeInTheDocument();
    expect(
      within(expSection).queryByText(/Product & Retention Leadership/i)
    ).not.toBeInTheDocument();
  });

  it("places Tetris below Education and above Contact, updates Footer/Contact, and uses uploaded logos", () => {
    renderApp();

    const eduSection = screen.getByRole("region", {
      name: /bits pilani & nss school/i,
    });
    expect(within(eduSection).getByAltText("BITS Pilani logo")).toHaveAttribute(
      "src",
      expect.stringContaining("bits-pilani-logo.png")
    );
    expect(
      within(eduSection).getByAltText("National Service Scheme (NSS) emblem")
    ).toHaveAttribute("src", expect.stringContaining("nss-logo.png"));
    expect(
      within(eduSection).getByText(/DBMS, Combinatorial Maths/i)
    ).toBeInTheDocument();

    // NSS period appears before description
    const nssPeriod = within(eduSection).getByText(/Sep 2023 – Jul 2025/i);
    const nssImpact = within(eduSection).getByText(/Taught Class 12 Math/i);
    expect(
      nssPeriod.compareDocumentPosition(nssImpact) &
        Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();

    // Verify section DOM order: Education -> Tetris Playground -> Contact
    const playgroundSection = screen.getByRole("region", {
      name: /play tetris/i,
    });
    const contactSection = screen.getByRole("region", {
      name: /need someone who talks to users/i,
    });
    expect(
      eduSection.compareDocumentPosition(playgroundSection) &
        Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();
    expect(
      playgroundSection.compareDocumentPosition(contactSection) &
        Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();

    // Website card and word "Intern" removed from Contact copy
    expect(within(contactSection).queryByText("Website")).not.toBeInTheDocument();
    expect(
      within(contactSection).queryByText(/Product Intern/i)
    ).not.toBeInTheDocument();
    expect(
      within(contactSection).getByText(
        /Product, GTM, Growth, or Forward Deployed roles/i
      )
    ).toBeInTheDocument();

    // Footer checks: no Resume or Email button, unboxed social icons, teacup SVG, line-broken mobile degree
    const footer = screen.getByRole("contentinfo");
    expect(within(footer).getByText("Bhavya Gupta")).toBeInTheDocument();
    expect(
      within(footer).queryByRole("link", { name: /open resume pdf/i })
    ).not.toBeInTheDocument();
    expect(
      within(footer).queryByRole("link", { name: /email bhavya gupta/i })
    ).not.toBeInTheDocument();
    for (const footerLink of within(footer).getAllByRole("link")) {
      expect(footerLink.className).not.toContain("saas-btn-secondary");
    }
    expect(
      within(footer).getByRole("img", { name: /cup of warm tea illustration/i })
    ).toBeInTheDocument();

    // Translucent Back to top button
    Object.defineProperty(window, "scrollY", { value: 500, configurable: true });
    fireEvent.scroll(window);
    const backToTopBtn = screen.getByRole("button", { name: /back to top/i });
    expect(backToTopBtn.className).toContain("backdrop-blur-md");

    // Contact form validation & submit
    expect(sanitizeField("  Hello\n\rWorld\t! ", 40)).toBe("Hello World !");
    expect(
      buildMailtoHref(profileConfig.email, "Role", "Hello").startsWith(
        `mailto:${profileConfig.email}?`
      )
    ).toBe(true);

    const openSpy = vi.spyOn(window, "open").mockImplementation(() => null);
    fireEvent.click(screen.getByRole("button", { name: /compose email/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(
      /at least 4 characters/i
    );

    fireEvent.change(screen.getByLabelText(/message/i), {
      target: {
        value: "Hi Bhavya, let's chat about our Product & GTM Intern role.",
      },
    });
    fireEvent.click(screen.getByRole("button", { name: /compose email/i }));

    expect(openSpy).toHaveBeenCalledWith(
      expect.stringContaining("mail.google.com/mail/"),
      "_blank",
      "noopener,noreferrer"
    );
  });

  it("mounts whole-site TargetCursor overlay for fine pointers", () => {
    const origMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query.includes("pointer: fine"),
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    try {
      render(<TargetCursor />);
      const cursorOverlay = screen.getByTestId("target-cursor");
      expect(cursorOverlay).toBeInTheDocument();
      fireEvent.pointerMove(window, { clientX: 120, clientY: 180, pointerType: "mouse" });
      fireEvent.pointerDown(window, { clientX: 120, clientY: 180, pointerType: "mouse" });
    } finally {
      window.matchMedia = origMatchMedia;
    }
  });

  it("emits complete ProfilePage, Person, WebSite, ItemList, CreativeWork, and BreadcrumbList JSON-LD with clean metadata", async () => {
    expect(SITE_DESCRIPTION).not.toMatch(/\bIntern\b/i);
    expect(profileConfig.roleTitle).not.toMatch(/Intern/i);

    const robotsConfig = robots();
    expect(robotsConfig.sitemap).toBe("https://www.bhavya.me/sitemap.xml");
    expect("host" in robotsConfig).toBe(false);

    const sitemapEntries = sitemap();
    expect(sitemapEntries).toHaveLength(1 + projects.length);

    const { container: homeContainer } = render(
      <ThemeProvider>
        <HomePage />
      </ThemeProvider>
    );
    const homeScript = homeContainer.querySelector(
      'script[type="application/ld+json"]'
    );
    expect(homeScript?.textContent).toBeTruthy();
    const homeGraph = JSON.parse(homeScript!.textContent!)["@graph"] as Array<
      Record<string, unknown>
    >;
    const types = homeGraph.map((node) => node["@type"]);
    expect(types).toEqual(
      expect.arrayContaining(["ProfilePage", "Person", "WebSite", "ItemList"])
    );
    const personNode = homeGraph.find((n) => n["@type"] === "Person");
    expect(personNode?.image).toBe("https://www.bhavya.me/opengraph-image");
    expect(String(personNode?.jobTitle ?? "")).not.toMatch(/Intern/i);

    const caseElement = await ProjectCaseStudyPage({
      params: Promise.resolve({ slug: "customer-intelligence" }),
    });
    const { container: projectContainer } = render(
      <ThemeProvider>{caseElement}</ThemeProvider>
    );
    const projectScript = projectContainer.querySelector(
      'script[type="application/ld+json"]'
    );
    expect(projectScript?.textContent).toBeTruthy();
    const projectGraph = JSON.parse(projectScript!.textContent!)[
      "@graph"
    ] as Array<Record<string, unknown>>;
    expect(projectGraph.map((n) => n["@type"])).toEqual(
      expect.arrayContaining(["CreativeWork", "BreadcrumbList"])
    );
  });
});
