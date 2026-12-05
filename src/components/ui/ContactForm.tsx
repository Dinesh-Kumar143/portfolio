"use client";
import { useState, FormEvent } from "react";
import Button from "./Button";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const formData = new FormData(e.currentTarget);
    const data = {
      firstName: formData.get("firstName") as string,
      lastName: formData.get("lastName") as string,
      email: formData.get("email") as string,
      subject: formData.get("subject") as string,
      message: formData.get("message") as string,
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to send message");
      }

      setStatus("sent");
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setStatus("idle"), 5000);
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16, textAlign: "left" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div className="contact-field">
          <label>First Name</label>
          <input type="text" name="firstName" required placeholder="John" />
        </div>
        <div className="contact-field">
          <label>Last Name</label>
          <input type="text" name="lastName" required placeholder="Doe" />
        </div>
      </div>

      <div className="contact-field">
        <label>Email Address</label>
        <input type="email" name="email" required placeholder="john@company.com" />
      </div>

      <div className="contact-field">
        <label>Subject</label>
        <input type="text" name="subject" placeholder="Project Inquiry · Collaboration · Hello" />
      </div>

      <div className="contact-field">
        <label>Message</label>
        <textarea name="message" required rows={5} minLength={10} maxLength={5000} placeholder="Tell me about your project or opportunity..." />
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, flexWrap: "wrap" }}>
        <Button type="submit" variant="primary" disabled={status === "sending"} className="justify-center">
          {status === "idle" && "Send Message"}
          {status === "sending" && "Sending…"}
          {status === "sent" && "Message Sent ✓"}
          {status === "error" && "Try Again"}
        </Button>
        <span style={{ fontSize: 12, color: "var(--ink-faint)" }}>I typically reply within 24 hours.</span>
      </div>

      {status === "sent" && (
        <p style={{ fontSize: 13, fontWeight: 500, color: "#2e7d32" }}>
          Thank you! I&apos;ll be in touch within 24 hours.
        </p>
      )}

      {status === "error" && (
        <p style={{ fontSize: 13, fontWeight: 500, color: "#c62828" }}>
          {errorMessage || "Failed to send message. Please try again."}
        </p>
      )}
    </form>
  );
}
