import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { OptInPageClient } from "../OptInPageClient";

const submitMock = vi.fn();
const withdrawMock = vi.fn();

vi.mock("@/convex/_generated/api", () => ({
  api: {
    communicationPreferences: {
      submit: "communicationPreferences:submit",
      withdraw: "communicationPreferences:withdraw",
    },
  },
}));

vi.mock("convex/react", () => ({
  useMutation: (ref: string) =>
    ref === "communicationPreferences:withdraw" ? withdrawMock : submitMock,
}));

describe("OptInPageClient validation", () => {
  beforeEach(() => {
    submitMock.mockReset().mockResolvedValue(undefined);
    withdrawMock.mockReset().mockResolvedValue(undefined);
  });

  it("rejects an invalid email format on Opt-In without calling submit", () => {
    render(<OptInPageClient />);

    fireEvent.change(screen.getByLabelText("Email Address *"), {
      target: { value: "alice.example.com" },
    });
    fireEvent.click(screen.getByLabelText(/Email Marketing/i));
    fireEvent.click(screen.getByRole("button", { name: "Update Preferences" }));

    expect(screen.getByRole("alert").textContent).toBe(
      "Please enter a valid email address",
    );
    expect(submitMock).not.toHaveBeenCalled();
  });

  it("rejects a partial phone number when SMS consent is checked on Opt-In", () => {
    render(<OptInPageClient />);

    fireEvent.change(screen.getByLabelText("Email Address *"), {
      target: { value: "owner@company.com" },
    });
    fireEvent.change(screen.getByLabelText("Phone Number (for SMS)"), {
      target: { value: "510" },
    });
    fireEvent.click(
      screen.getByLabelText(/Appointment reminders, updates, and notifications/i),
    );
    fireEvent.click(screen.getByRole("button", { name: "Update Preferences" }));

    expect(screen.getByRole("alert").textContent).toBe(
      "Please enter a valid 10-digit phone number to receive SMS messages",
    );
    expect(submitMock).not.toHaveBeenCalled();
  });

  it("rejects an invalid email format on Opt-Out without calling withdraw", () => {
    render(<OptInPageClient />);

    const withdrawEmailInput = screen.getByLabelText("Email Address");
    fireEvent.change(withdrawEmailInput, {
      target: { value: "not-an-email" },
    });
    fireEvent.click(
      screen.getByLabelText(/Email Communications/i),
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Opt Out of Selected Communications" }),
    );

    expect(screen.getByRole("alert").textContent).toBe(
      "Please enter a valid email address",
    );
    expect(withdrawMock).not.toHaveBeenCalled();
  });

  it("rejects a partial phone number on Opt-Out without calling withdraw", () => {
    render(<OptInPageClient />);

    const withdrawPhoneInput = screen.getByLabelText("Phone Number");
    fireEvent.change(withdrawPhoneInput, {
      target: { value: "510" },
    });
    fireEvent.click(screen.getByLabelText(/Phone Calls/i));
    fireEvent.click(
      screen.getByRole("button", { name: "Opt Out of Selected Communications" }),
    );

    expect(screen.getByRole("alert").textContent).toBe(
      "Please enter a valid 10-digit phone number",
    );
    expect(withdrawMock).not.toHaveBeenCalled();
  });

  it("submits Opt-Out when a valid 10-digit phone number and channel are provided", async () => {
    render(<OptInPageClient />);

    const withdrawPhoneInput = screen.getByLabelText("Phone Number");
    fireEvent.change(withdrawPhoneInput, {
      target: { value: "5104054330" },
    });
    fireEvent.click(screen.getByLabelText(/Phone Calls/i));
    fireEvent.click(
      screen.getByRole("button", { name: "Opt Out of Selected Communications" }),
    );

    await waitFor(() => {
      expect(withdrawMock).toHaveBeenCalledTimes(1);
    });
    expect(withdrawMock).toHaveBeenCalledWith({
      email: undefined,
      phone: "(510) 405-4330",
      optOutEmail: false,
      optOutSms: false,
      optOutPhone: true,
      sourcePage: "/opt-in",
    });
  });
});
