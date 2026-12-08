"use client";

import { useState } from "react";

type FormStatus = {
  state: "idle" | "submitting" | "success" | "error";
  message: string;
};

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>({
    state: "idle",
    message: "",
  });

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus({ state: "submitting", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
        }),
      });
      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(result.error || "Unable to send your message.");
      }

      form.reset();
      setStatus({
        state: "success",
        message: "Message sent successfully.",
      });
    } catch (error) {
      setStatus({
        state: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      });
    }
  };

  return (
    <form className="education__form" onSubmit={handleSubmit}>
      <h3>Connect With Me</h3>
      <label>
        Name
        <input
          type="text"
          name="name"
          autoComplete="name"
          maxLength={120}
          required
        />
      </label>
      <label>
        Email
        <input
          type="email"
          name="email"
          autoComplete="email"
          maxLength={254}
          required
        />
      </label>
      <label>
        Message
        <textarea name="message" rows={5} maxLength={5000} required />
      </label>
      <button
        className="button button--lilac"
        type="submit"
        disabled={status.state === "submitting"}
      >
        {status.state === "submitting" ? "Sending..." : "Send message"}
      </button>
      {status.message && (
        <p
          className={`education__status education__status--${status.state}`}
          role={status.state === "error" ? "alert" : "status"}
          aria-live="polite"
        >
          {status.message}
        </p>
      )}
    </form>
  );
}
