import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PortfolioApp } from "@/components/PortfolioApp";
import { ThemeProvider } from "@/components/ThemeProvider";
import { animateCount } from "@/components/AnimatedCounter";
import {
  buildMailtoHref,
  sanitizeField,
} from "@/components/sections/ContactSection";
import { profileConfig, SITE_URL } from "@/data/profile";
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
  it("renders Interactive Workdesk, centered social logos without status pill, and 5-metric proof strip", () => {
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

    // Hero status pill and word CTA buttons were removed per review feedback
    expect(
      screen.queryByText(/open to gtm, growth & forward deployed roles/i)
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /see case studies/i })
    ).not.toBeInTheDocument();

    // Interactive Workdesk is present
    expect(screen.getByText(/interactive workdesk/i)).toBeInTheDocument();

    // Centered Hero icon-only logo links including Instagram (@bhavya_g27)
    const heroSocials = screen.getByRole("navigation", {
      name: /hero social links/i,
    });
    expect(
      within(heroSocials).getByRole("link", { name: /linkedin/i })
    ).toHaveAttribute("href", expect.stringContaining("linkedin.com"));
    expect(
      within(heroSocials).getByRole("link", { name: /@bhavya_g27/i })
    ).toHaveAttribute("href", "https://www.instagram.com/bhavya_g27/");
    expect(
      within(heroSocials).getByRole("link", { name: /github/i })
    ).toHaveAttribute("href", "https://github.com/okBhavya");
    expect(
      within(heroSocials).getByRole("link", { name: /email/i })
    ).toHaveAttribute("href", expect.stringContaining("mail.google.com/mail/"));

    const proofRegion = screen.getByRole("region", {
      name: /key numbers across recent product, gtm, and data work/i,
    });
    expect(
      within(proofRegion).getByRole("link", { name: /₹12 Cr\+/i })
    ).toHaveAttribute("href", "#case-studies");
    expect(
      within(proofRegion).getByRole("link", { name: /42\.4M/i })
    ).toHaveAttribute("href", "/projects/customer-intelligence");
    expect(
      within(proofRegion).getByRole("link", { name: /16,000\+/i })
    ).toHaveAttribute("href", "#experience");
    expect(
      within(proofRegion).getByRole("link", { name: /₹7 Lakhs/i })
    ).toHaveAttribute("href", "#experience");
    expect(
      within(proofRegion).getByRole("link", { name: /17\+/i })
    ).toHaveAttribute("href", "#experience");

    expect(projects).toHaveLength(4);
    expect(experiences).toHaveLength(4);
    expect(experiences[0].role).toBe("Forward Deployed Engineer (FDE) Intern");
    expect(SITE_URL).toBe("https://www.bhavya.me");
  });

  it("toggles light and dark themes cleanly from header and Workdesk window hotspot", () => {
    renderApp();
    expect(document.documentElement.getAttribute("data-theme")).not.toBe(
      "night"
    );

    const toggleBtn = screen.getByRole("button", {
      name: /switch to dark mode/i,
    });
    fireEvent.click(toggleBtn);
    expect(document.documentElement.getAttribute("data-theme")).toBe("night");

    const lightBtn = screen.getByRole("button", {
      name: /switch to light mode/i,
    });
    fireEvent.click(lightBtn);
    expect(document.documentElement.getAttribute("data-theme")).toBe("day");

    // Clicking the Workdesk window hotspot also toggles the theme
    const windowHotspot = screen.getByRole("button", {
      name: /switch to night theme/i,
    });
    fireEvent.click(windowHotspot);
    expect(document.documentElement.getAttribute("data-theme")).toBe("night");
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
    flushNext(4500); // Out-of-order negative delta
    flushNext(5500);
    flushNext(8500);

    expect(emitted.length).toBe(4);
    expect(emitted.every((v) => v >= 0 && v <= 17)).toBe(true);
    expect(emitted[0]).toBe(0);
    expect(emitted[1]).toBe(0);
    expect(emitted[3]).toBe(17);

    cancel();
  });

  it("renders all 4 Product & GTM case studies and opens/closes the interactive modal", async () => {
    renderApp();

    const caseSection = screen.getByRole("region", {
      name: /launches, retention work, and user data/i,
    });

    for (const study of projects) {
      expect(within(caseSection).getByText(study.title)).toBeInTheDocument();
    }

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
    expect(within(dialog).getByText(/02 · What I Found/i)).toBeInTheDocument();
    expect(
      within(dialog).getByText(/03 · What I Built & Ran/i)
    ).toBeInTheDocument();

    fireEvent.click(
      within(dialog).getByRole("button", { name: /close case study/i })
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders 2-column Capabilities Matrix and interactive SU App cohort playbook", () => {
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

    const churnTab = within(playbookSection).getByRole("button", {
      name: /low-balance drop-off segment/i,
    });
    fireEvent.click(churnTab);
    expect(churnTab).toHaveAttribute("aria-pressed", "true");
    expect(
      within(playbookSection).getByText(
        /Run A\/B tests on payment nudges triggered by logistic regression/i
      )
    ).toBeInTheDocument();
  });

  it("switches cleanly between the 3 clickable Experience sections (Internships, Leadership, Projects)", async () => {
    renderApp();

    const expSection = screen.getByRole("region", {
      name: /what i've done across teams/i,
    });

    // Default tab: Internships (Vitalize + KITE)
    const internshipsTab = within(expSection).getByRole("tab", {
      name: /internships/i,
    });
    const leadershipTab = within(expSection).getByRole("tab", {
      name: /leadership/i,
    });
    const projectsTab = within(expSection).getByRole("tab", {
      name: /projects/i,
    });

    expect(internshipsTab).toHaveAttribute("aria-selected", "true");
    expect(
      within(expSection).getAllByText(/Vitalize Healthcare/i).length
    ).toBeGreaterThanOrEqual(1);
    expect(
      within(expSection).getByText(
        /Kerala Infrastructure and Technology for Education/i
      )
    ).toBeInTheDocument();
    expect(
      within(expSection).queryByText(/Department of Legacy/i)
    ).not.toBeInTheDocument();

    // Switch to Leadership
    fireEvent.click(leadershipTab);
    expect(leadershipTab).toHaveAttribute("aria-selected", "true");
    expect(
      within(expSection).getByText(/Department of Legacy/i)
    ).toBeInTheDocument();
    expect(
      within(expSection).getByText(/Students' Union Technical Team/i)
    ).toBeInTheDocument();

    // Switch to Projects
    fireEvent.click(projectsTab);
    expect(projectsTab).toHaveAttribute("aria-selected", "true");
    expect(
      within(expSection).getByText(/StudyDeck 2\.0: Campus Study Platform Relaunch/i)
    ).toBeInTheDocument();

    const expModalBtn = within(expSection).getAllByRole("button", {
      name: /open case study/i,
    })[0];
    fireEvent.click(expModalBtn);
    expect(
      await screen.findByRole("dialog", { name: /studydeck 2\.0/i })
    ).toBeInTheDocument();
  });

  it("renders BITS Pilani & NSS logos, translucent back-to-top button, clean Footer with chai cup, and Contact channels", () => {
    renderApp();

    // Education & NSS logos
    const eduSection = screen.getByRole("region", {
      name: /bits pilani & nss school/i,
    });
    expect(within(eduSection).getByAltText("BITS Pilani logo")).toBeInTheDocument();
    expect(
      within(eduSection).getByRole("img", {
        name: /National Service Scheme \(NSS\) emblem/i,
      })
    ).toBeInTheDocument();
    expect(
      within(eduSection).getByText(/Human-Computer Interaction/i)
    ).toBeInTheDocument();
    expect(
      within(eduSection).getByText(/75%\+ in board exams/i)
    ).toBeInTheDocument();

    // Translucent Back to top button (becomes visible on scroll)
    Object.defineProperty(window, "scrollY", { value: 500, configurable: true });
    fireEvent.scroll(window);
    const backToTopBtn = screen.getByRole("button", {
      name: /back to top/i,
    });
    expect(backToTopBtn.className).toContain("backdrop-blur-md");
    expect(backToTopBtn.className).toContain("/55");

    // Footer: "Bhavya Gupta" without "· bhavya.me", plus teacup SVG, plus no raw email text in footer bar
    const footer = screen.getByRole("contentinfo");
    expect(within(footer).getByText("Bhavya Gupta")).toBeInTheDocument();
    expect(within(footer).queryByText(/bhavya\.me/)).not.toBeInTheDocument();
    expect(within(footer).queryByText(profileConfig.email)).not.toBeInTheDocument();
    expect(
      within(footer).getByRole("img", { name: /cup of warm tea illustration/i })
    ).toBeInTheDocument();
    expect(
      within(footer).getByRole("link", { name: /instagram/i })
    ).toHaveAttribute("href", "https://www.instagram.com/bhavya_g27/");

    // Contact section utilities + Instagram social card
    const contactSection = screen.getByRole("region", {
      name: /need someone who talks to users/i,
    });
    expect(within(contactSection).getByText("@bhavya_g27")).toBeInTheDocument();

    expect(sanitizeField("  Hello\n\rWorld\t! ", 40)).toBe("Hello World !");
    const mailHref = buildMailtoHref(
      profileConfig.email,
      "Product / GTM Role",
      "Hello Bhavya"
    );
    expect(mailHref.startsWith(`mailto:${profileConfig.email}?`)).toBe(true);

    const openSpy = vi.spyOn(window, "open").mockImplementation(() => null);
    expect(
      screen.getAllByText(profileConfig.phone).length
    ).toBeGreaterThanOrEqual(1);
    expect(
      screen.getAllByText(profileConfig.email).length
    ).toBeGreaterThanOrEqual(1);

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
});
