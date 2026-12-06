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

describe("Bhavya Gupta GTM Portfolio", () => {
  it("renders human GTM positioning, sticky navigation links, resume CTA, and 5-metric proof strip", () => {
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

    expect(
      screen.getByRole("heading", { level: 1 })
    ).toHaveTextContent(profileConfig.heroHeadline);

    expect(
      screen.getByRole("link", { name: /see case studies/i })
    ).toHaveAttribute("href", "#case-studies");

    const proofRegion = screen.getByRole("region", {
      name: /key numbers across recent gtm and data work/i,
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

  it("toggles light and dark themes cleanly from the header switch", () => {
    renderApp();
    expect(document.documentElement.getAttribute("data-theme")).not.toBe("night");

    const toggleBtn = screen.getByRole("button", { name: /switch to dark mode/i });
    fireEvent.click(toggleBtn);
    expect(document.documentElement.getAttribute("data-theme")).toBe("night");

    const lightBtn = screen.getByRole("button", { name: /switch to light mode/i });
    fireEvent.click(lightBtn);
    expect(document.documentElement.getAttribute("data-theme")).toBe("day");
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

  it("renders all 4 GTM case studies and opens/closes the interactive modal", async () => {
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
    expect(within(dialog).getByText(/01 · Context & Problem/i)).toBeInTheDocument();
    expect(within(dialog).getByText(/02 · What I Found/i)).toBeInTheDocument();
    expect(within(dialog).getByText(/03 · What I Built & Ran/i)).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole("button", { name: /close case study/i }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders 2-column Capabilities Matrix and interactive SU App cohort playbook", () => {
    renderApp();

    const playbookSection = screen.getByRole("region", {
      name: /how strategy pairs with shipping code/i,
    });

    expect(
      within(playbookSection).getByRole("heading", { name: /GTM & Product Strategy/i })
    ).toBeInTheDocument();
    expect(
      within(playbookSection).getByRole("heading", { name: /Analytics & Technical Stack/i })
    ).toBeInTheDocument();

    const churnTab = within(playbookSection).getByRole("button", {
      name: /low-balance drop-off segment/i,
    });
    fireEvent.click(churnTab);
    expect(churnTab).toHaveAttribute("aria-pressed", "true");
    expect(
      within(playbookSection).getByText(/Run A\/B tests on payment nudges triggered by logistic regression/i)
    ).toBeInTheDocument();
  });

  it("renders GTM experience, education & NSS community, and contact channels with phone", () => {
    renderApp();

    const expSection = screen.getByRole("region", {
      name: /what i've done across teams/i,
    });
    expect(
      within(expSection).getAllByText(/Vitalize Healthcare/i).length
    ).toBeGreaterThanOrEqual(1);
    expect(within(expSection).getByText(/Department of Legacy/i)).toBeInTheDocument();
    expect(
      within(expSection).getByText(/Kerala Infrastructure and Technology for Education/i)
    ).toBeInTheDocument();

    const eduSection = screen.getByRole("region", {
      name: /bits pilani & nss school/i,
    });
    expect(within(eduSection).getByText(/Human-Computer Interaction/i)).toBeInTheDocument();
    expect(within(eduSection).getByText(/75%\+ in board exams/i)).toBeInTheDocument();

    expect(sanitizeField("  Hello\n\rWorld\t! ", 40)).toBe("Hello World !");
    const mailHref = buildMailtoHref(
      profileConfig.email,
      "GTM Role",
      "Hello Bhavya"
    );
    expect(mailHref.startsWith(`mailto:${profileConfig.email}?`)).toBe(true);

    const openSpy = vi.spyOn(window, "open").mockImplementation(() => null);
    expect(screen.getAllByText(profileConfig.phone).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(profileConfig.email).length).toBeGreaterThanOrEqual(1);

    fireEvent.click(screen.getByRole("button", { name: /compose email/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(/at least 4 characters/i);

    fireEvent.change(screen.getByLabelText(/message/i), {
      target: { value: "Hi Bhavya, let's chat about our GTM Engineer opening." },
    });
    fireEvent.click(screen.getByRole("button", { name: /compose email/i }));

    expect(openSpy).toHaveBeenCalledWith(
      expect.stringContaining("mail.google.com/mail/"),
      "_blank",
      "noopener,noreferrer"
    );
  });
});
