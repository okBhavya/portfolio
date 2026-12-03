import React from "react";
import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { AnimatedCounter, animateCount } from "@/components/AnimatedCounter";
import { PortfolioApp } from "@/components/PortfolioApp";
import { ThemeProvider } from "@/components/ThemeProvider";
import { switchTheme } from "@/lib/themeTransition";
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

describe("Bhavya Gupta Portfolio", () => {
  it("renders verified identity, hero copy, and navigation links", () => {
    renderApp();

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /intersection of ai, engineering, and product/i,
      })
    ).toBeInTheDocument();

    expect(screen.getByText(profileConfig.heroGreeting)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Open Resume PDF" })
    ).toHaveAttribute("href", "/resume.pdf");
    expect(
      screen.getByRole("link", { name: "Open Bhavya Gupta Resume PDF" })
    ).toHaveAttribute("href", "/resume.pdf");

    const proofRegion = screen.getByRole("region", {
      name: /selected impact highlights/i,
    });
    expect(
      within(proofRegion).getByRole("link", { name: /campus txns analysed/i })
    ).toHaveAttribute("href", "#experience");
    expect(
      within(proofRegion).getByRole("link", { name: /schools covered/i })
    ).toHaveAttribute("href", "#experience");
    expect(within(proofRegion).getByText("16,000+")).toBeInTheDocument();
    expect(screen.queryByText(/40,000/)).not.toBeInTheDocument();
    expect(
      within(proofRegion).getByRole("link", { name: /mpc vs pid baseline/i })
    ).toHaveAttribute("href", "/projects/world-models");
    expect(
      within(proofRegion).getByRole("link", { name: /events processed/i })
    ).toHaveAttribute("href", "/projects/customer-intelligence");

    expect(screen.getAllByText(profileConfig.email).length).toBeGreaterThanOrEqual(1);
    expect(projects.filter((p) => p.featured)).toHaveLength(6);
    expect(projects.find((p) => p.slug === "flood-prediction")?.featured).toBe(true);
    expect(
      projects.find((p) => p.slug === "distributed-task-queue")?.featured
    ).toBe(true);
    expect(projects.find((p) => p.slug === "planet-sentinel")).toBeUndefined();
    expect(projects.find((p) => p.id === "planpilot")).toBeUndefined();
    expect(projects.find((p) => p.id === "internship-hunter")).toBeUndefined();
    expect(experiences).toHaveLength(6);
    expect(experiences.find((e) => e.id === "vitalize")?.kind).toBe("internship");
    expect(screen.getByText("Interactive Workdesk")).toBeInTheDocument();
    expect(
      screen.queryByText(/where i spend my time/i)
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /^education and personality$/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: /studying at his desk/i })
    ).toBeInTheDocument();
    expect(screen.getByAltText("BITS Pilani logo")).toBeInTheDocument();
    expect(
      screen.queryByText(/intelligent systems, explore ideas/i)
    ).not.toBeInTheDocument();
    expect(screen.queryByText("Behavioural cohorts")).not.toBeInTheDocument();
    expect(screen.queryByText(/Areas I gravitate toward/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Not a corporate CV/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/No fake 90% skill bars/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/01 \/ What I Study/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Built with Next\.js/i)).not.toBeInTheDocument();
    expect(
      screen.getByText(/Having plenty of sleep while evolving beyond endless expectations/i)
    ).toBeInTheDocument();
    // Back to top is hidden from assistive tech at y = 0 and revealed once scrolled past 420px
    expect(
      screen.queryByRole("button", { name: "Back to top" })
    ).not.toBeInTheDocument();
    Object.defineProperty(window, "scrollY", { value: 520, writable: true });
    fireEvent.scroll(window);
    expect(
      screen.getByRole("button", { name: "Back to top" })
    ).toBeInTheDocument();
    Object.defineProperty(window, "scrollY", { value: 0, writable: true });
    fireEvent.scroll(window);

    expect(screen.getByText(/Selected Coursework/i)).toBeInTheDocument();
    expect(screen.getByText("Data Structure & Algorithms")).toBeInTheDocument();
    expect(screen.getByText("Object Oriented Programming")).toBeInTheDocument();
    expect(screen.queryByText(/^Algorithms$/)).not.toBeInTheDocument();
    expect(screen.getByText("Human-Computer Interaction")).toBeInTheDocument();
    expect(screen.queryByText(/Oasis|Apogee/i)).not.toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: /How I Approach a Problem/i })
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Step\s*03/i }));
    expect(
      screen.getByRole("heading", { level: 4, name: /3\. Prototype Modular Systems/i })
    ).toBeInTheDocument();
  });

  it("toggles Day and Night theme via desk window portal (no top navbar theme button)", () => {
    renderApp();
    // Header navbar toggle button removed
    expect(
      screen.queryByRole("button", { name: /night mode: switch/i })
    ).not.toBeInTheDocument();

    const portalWindow = screen.getByRole("button", {
      name: /switch to night theme/i,
    });
    expect(portalWindow).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(portalWindow);
    expect(document.documentElement.getAttribute("data-theme")).toBe("night");
    expect(
      screen.getByRole("button", {
        name: /switch to day theme/i,
      })
    ).toHaveAttribute("aria-pressed", "true");

    const heroSection = document.getElementById("home");
    expect(heroSection).not.toBeNull();
    const nightImages = within(heroSection!).getAllByRole("img");
    expect(nightImages).toHaveLength(1);
    expect(nightImages[0].getAttribute("alt")).toMatch(/night-mode workspace illustration/i);
    expect(heroSection!.querySelector('img[src*="owl-reading"]')).toHaveAttribute("aria-hidden", "true");
    expect(heroSection!.querySelector('img[src*="owl-reading"]')).toHaveAttribute("alt", "");

    fireEvent.click(
      screen.getByRole("button", {
        name: /switch to day theme/i,
      })
    );
    const dayImages = within(heroSection!).getAllByRole("img");
    expect(dayImages).toHaveLength(1);
    expect(dayImages[0].getAttribute("alt")).toMatch(/illustrated workspace showing bhavya gupta/i);

    // Pre-warming alternate theme on pointer move must still expose strictly one accessible hero image
    fireEvent.pointerMove(heroSection!.querySelector(".hero-stage")!.parentElement!, {
      pointerType: "mouse",
      clientX: 100,
      clientY: 100,
    });
    expect(within(heroSection!).getAllByRole("img")).toHaveLength(1);

    // Verify switchTheme uses startViewTransition when available and theme-switching fallback cleanly
    const mockStartViewTransition = vi.fn((cb: () => void) => cb());
    Object.defineProperty(document, "startViewTransition", {
      value: mockStartViewTransition,
      configurable: true,
      writable: true,
    });
    const applied: string[] = [];
    switchTheme("night", (t) => applied.push(t));
    expect(mockStartViewTransition).toHaveBeenCalledTimes(1);
    expect(applied).toEqual(["night"]);
    Reflect.deleteProperty(document, "startViewTransition");
  });

  it("clamps AnimatedCounter rAF timestamps to [0, 1] and never produces negative or overshoot values", () => {
    const emitted: number[] = [];
    const callbacks: FrameRequestCallback[] = [];
    const schedule = (cb: FrameRequestCallback) => {
      callbacks.push(cb);
      return callbacks.length;
    };

    const cancel = animateCount(16000, 380, (v) => emitted.push(v), schedule, () => {});
    // Simulated crawler/browser edge cases: early timestamp -> clock rewind -> partial progress -> huge overshoot
    callbacks.shift()?.(-5000);
    callbacks.shift()?.(-500000);
    callbacks.shift()?.(-4810);
    callbacks.shift()?.(999999);

    expect(emitted.length).toBeGreaterThanOrEqual(3);
    for (const val of emitted) {
      expect(val).toBeGreaterThanOrEqual(0);
      expect(val).toBeLessThanOrEqual(16000);
    }
    expect(emitted[0]).toBe(0);
    expect(emitted[emitted.length - 1]).toBe(16000);
    cancel();

    // Verify component stays non-negative even if performance.now() > rAF timestamp
    const perfSpy = vi.spyOn(performance, "now").mockReturnValue(500000);
    const rafQueue: FrameRequestCallback[] = [];
    const rafSpy = vi
      .spyOn(window, "requestAnimationFrame")
      .mockImplementation((cb) => {
        rafQueue.push(cb);
        return rafQueue.length;
      });
    const cancelSpy = vi
      .spyOn(window, "cancelAnimationFrame")
      .mockImplementation(() => {});

    try {
      const { container } = render(
        <AnimatedCounter value={12} prefix="₹" suffix=" Cr+" />
      );
      expect(container).toHaveTextContent("₹12 Cr+");

      act(() => {
        rafQueue.shift()?.(120);
      });
      expect(container.textContent).not.toContain("-");

      act(() => {
        rafQueue.shift()?.(620);
      });
      expect(container).toHaveTextContent("₹12 Cr+");
    } finally {
      perfSpy.mockRestore();
      rafSpy.mockRestore();
      cancelSpy.mockRestore();
    }
  });

  it("spins React Bits 3D circular carousel with arrows & keyboard (no category filters), and opens/closes case study modal", async () => {
    renderApp();

    const projectsSection = screen.getByRole("region", {
      name: /experiments & systems i've built/i,
    });

    // Wait for dynamic-imported desktop CircularCarousel chunk in jsdom
    const carouselEl = await within(projectsSection).findByRole(
      "region",
      {
        name: "Projects circular carousel",
      },
      { timeout: 3500 }
    );

    // Category filter strip removed
    expect(
      within(projectsSection).queryByRole("button", { name: "AI / ML" })
    ).not.toBeInTheDocument();

    // Odometer stacked digits & fraction tokens must not leak into DOM text or screen readers
    expect(carouselEl.textContent).not.toContain("0123456789");
    expect(carouselEl.textContent).not.toContain("/06");
    expect(
      carouselEl.querySelector(".circular-carousel__digits")
    ).toHaveAttribute("aria-hidden", "true");
    expect(
      carouselEl.querySelector(".circular-carousel__count")
    ).toHaveAttribute("aria-hidden", "true");

    // Global window ArrowRight must NOT hijack carousel when carousel lacks focus
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(
      within(projectsSection).getByText("Project 1 of 6: World Models & MPC")
    ).toBeInTheDocument();

    // Every card in the carousel is directly openable (all 6 "Open Case Study" buttons rendered)
    expect(
      within(projectsSection).getAllByRole("button", {
        name: /open case study/i,
      }).length
    ).toBeGreaterThanOrEqual(6);

    // Circular wrap via Previous project button: 1 of 6 -> 6 of 6 (Distributed Task Queue)
    fireEvent.click(
      within(projectsSection).getByRole("button", { name: "Previous project" })
    );
    expect(
      within(projectsSection).getByText("Project 6 of 6: Distributed Task Queue")
    ).toBeInTheDocument();
    expect(
      within(projectsSection).getByRole("button", {
        name: "Focus Distributed Task Queue",
      })
    ).toHaveAttribute("aria-pressed", "true");

    // Keyboard ArrowRight wraps forward when carousel itself has focus: 6 of 6 -> 1 of 6
    carouselEl.focus();
    fireEvent.keyDown(carouselEl, { key: "ArrowRight" });
    expect(
      within(projectsSection).getByText("Project 1 of 6: World Models & MPC")
    ).toBeInTheDocument();

    // Step Next to Flood Prediction (2 of 6) and Customer Intelligence (3 of 6)
    fireEvent.click(
      within(projectsSection).getByRole("button", { name: "Next project" })
    );
    expect(
      within(projectsSection).getByText("Project 2 of 6: Flood Prediction")
    ).toBeInTheDocument();

    fireEvent.click(
      within(projectsSection).getByRole("button", { name: "Next project" })
    );
    expect(
      within(projectsSection).getByText("Project 3 of 6: Customer Intelligence")
    ).toBeInTheDocument();
    expect(
      within(projectsSection).getByRole("heading", {
        level: 3,
        name: "Customer Intelligence",
      })
    ).toBeInTheDocument();

    const openBtn = within(projectsSection).getByRole("button", {
      name: /open case study for customer intelligence/i,
    });
    fireEvent.click(openBtn);

    const dialog = await screen.findByRole(
      "dialog",
      {
        name: /customer intelligence & banner ranking engine/i,
      },
      { timeout: 3500 }
    );
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByText("42.4M / 3.02M")).toBeInTheDocument();
    expect(
      within(dialog).getByRole("link", { name: /^full page$/i })
    ).toHaveAttribute("href", "/projects/customer-intelligence");

    fireEvent.keyDown(window, { key: "Escape" });
    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", {
          name: /customer intelligence & banner ranking engine/i,
        })
      ).not.toBeInTheDocument();
    });
  });

  it("opens interactive hero desk popovers and SUTT cohort playbook tabs", async () => {
    renderApp();

    const globeProp = screen.getByRole("button", {
      name: /desk globe & badminton racket/i,
    });
    expect(
      screen.getByRole("button", { name: /mini nintendo console/i })
    ).toBeInTheDocument();
    expect(screen.queryByText(/hard tetris/i)).not.toBeInTheDocument();
    fireEvent.click(globeProp);

    const globeDialog = screen.getByRole("dialog", {
      name: /interests, impact & off-clock/i,
    });
    expect(globeDialog).toBeInTheDocument();

    fireEvent.click(
      within(globeDialog).getByRole("button", { name: /close desk note/i })
    );
    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", {
          name: /interests, impact & off-clock/i,
        })
      ).not.toBeInTheDocument();
    });

    const lowBalanceTab = screen.getByRole("button", {
      name: /low-balance drop-off segment/i,
    });
    fireEvent.click(lowBalanceTab);
    expect(
      screen.getByText(/timely low-balance recharge nudges/i)
    ).toBeInTheDocument();
  });

  it("surfaces tools with 1-click verified project and work experience links in section 04", () => {
    renderApp();

    const skillsSection = screen.getByRole("region", {
      name: /tools i ship with/i,
    });

    // Zero click hunting required: tools, concrete summary, and 1-click proof links are directly visible
    expect(within(skillsSection).getByText("SQL & DuckDB")).toBeInTheDocument();
    expect(
      within(skillsSection).getAllByText("Vitalize Healthcare").length
    ).toBeGreaterThanOrEqual(1);
    expect(
      within(skillsSection).getByRole("button", {
        name: /Customer Intelligence/i,
      })
    ).toBeInTheDocument();
  });

  it("starts Tetris, applies custom presets, and categorizes Work Experience cleanly", async () => {
    renderApp();

    expect(
      screen.getByRole("heading", { level: 2, name: /^play tetris$/i })
    ).toBeInTheDocument();

    const blindBtn = await screen.findByRole("button", { name: /^Blind Drop/i });
    fireEvent.click(blindBtn);
    expect(screen.getAllByText(/1\.20x/i).length).toBeGreaterThanOrEqual(1);

    // Mobile keeps Hold-only touch strip while Desktop panel exposes full clickable controls
    expect(
      screen.getByRole("button", { name: "Hold piece" })
    ).toBeInTheDocument();
    const moveLeftBtn = screen.getByRole("button", { name: "Move piece left" });
    expect(moveLeftBtn).toBeDisabled();
    expect(
      screen.getByRole("button", { name: "Rotate clockwise" })
    ).toBeDisabled();
    expect(screen.getByRole("button", { name: "Hard drop" })).toBeDisabled();
    expect(
      screen.getByRole("button", { name: "Restart match" })
    ).toBeEnabled();

    const expSection = screen.getByRole("region", {
      name: /work experience/i,
    });
    expect(
      within(expSection).getByText(/Vitalize Healthcare/i)
    ).toBeInTheDocument();
    expect(
      within(expSection).getByText(/CRF, spaCy, BiLSTM/i)
    ).toBeInTheDocument();
    expect(within(expSection).getAllByText("Internship").length).toBeGreaterThanOrEqual(2);
    expect(within(expSection).getAllByText("Own Build").length).toBeGreaterThanOrEqual(2);
    expect(within(expSection).getAllByText("Volunteer").length).toBeGreaterThanOrEqual(2);

    const startBtn = screen.getByRole("button", { name: /start tetris/i });
    fireEvent.click(startBtn);

    expect(screen.getByRole("button", { name: /pause/i })).toBeInTheDocument();
    expect(moveLeftBtn).toBeEnabled();
    expect(screen.getByRole("button", { name: "Rotate clockwise" })).toBeEnabled();
    expect(screen.getByRole("button", { name: "Hard drop" })).toBeEnabled();
    fireEvent.click(moveLeftBtn);
    fireEvent.click(screen.getByRole("button", { name: "Rotate clockwise" }));
    fireEvent.click(screen.getByRole("button", { name: "Hard drop" }));

    const muteBtn = screen.getByRole("button", {
      name: /mute sound effects/i,
    });
    fireEvent.click(muteBtn);
    expect(
      screen.getByRole("button", { name: /unmute sound effects/i })
    ).toHaveAttribute("aria-pressed", "true");
  });

  it("sanitizes contact inputs, validates empty submissions, and prepares Gmail + mailto compose drafts", () => {
    expect(sanitizeField("  Hello\n\rWorld\t! ", 40)).toBe("Hello World !");
    const mailHref = buildMailtoHref(
      profileConfig.email,
      "Test Subject",
      "Message body"
    );
    expect(mailHref.startsWith(`mailto:${profileConfig.email}?`)).toBe(true);

    const openSpy = vi.spyOn(window, "open").mockImplementation(() => null);
    renderApp();

    const heroEmailLink = screen.getByRole("link", { name: "Email" });
    expect(heroEmailLink.getAttribute("href")).toContain("mail.google.com/mail/");

    const emailMeLink = screen.getByRole("link", { name: /email me/i });
    expect(emailMeLink.getAttribute("href")).toContain("mail.google.com/mail/");

    fireEvent.click(screen.getByRole("button", { name: /compose email/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(/at least 4 characters/i);

    fireEvent.change(screen.getByLabelText(/message/i), {
      target: { value: "Hi Bhavya, excited to connect about ML engineering." },
    });
    fireEvent.click(screen.getByRole("button", { name: /compose email/i }));

    expect(openSpy).toHaveBeenCalledWith(
      expect.stringContaining("mail.google.com/mail/"),
      "_blank",
      "noopener,noreferrer"
    );
    expect(screen.queryByText(/gmail draft opened/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/B\.E\. CSE/i)).not.toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: /cup of warm tea illustration/i })
    ).toBeInTheDocument();
    expect(SITE_URL).toBe("https://www.bhavya.me");
  });
});
