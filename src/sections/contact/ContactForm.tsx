"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import { ArrowUpRight, Download } from "lucide-react";

import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";

interface Enquiry {
  name: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
}

export default function ContactForm() {
  const [enquiry, setEnquiry] =
    useState<Enquiry | null>(null);

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    setEnquiry({
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      interest: String(formData.get("interest") || ""),
      message: String(formData.get("message") || ""),
    });
  }

  function downloadEnquiry() {
    if (!enquiry) return;

    const content = [
      "ZAMEEN — PROPERTY ENQUIRY",
      "",
      `Name: ${enquiry.name}`,
      `Email: ${enquiry.email}`,
      `Phone: ${enquiry.phone}`,
      `Interested in: ${enquiry.interest}`,
      "",
      `Message: ${enquiry.message}`,
    ].join("\n");

    const blob = new Blob([content], {
      type: "text/plain",
    });

    const url = URL.createObjectURL(blob);

    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = "zameen-enquiry.txt";
    anchor.click();

    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  return (
    <form
      onSubmit={handleSubmit}
      onChange={() => {
        if (enquiry) setEnquiry(null);
      }}
      className="space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Full Name"
          name="name"
          placeholder="Your name"
          autoComplete="name"
          required
        />

        <Input
          label="Email Address"
          name="email"
          type="email"
          placeholder="Your email"
          autoComplete="email"
          required
        />
      </div>

      <Input
        label="Phone Number"
        name="phone"
        type="tel"
        autoComplete="tel"
        placeholder="+91"
        required
        minLength={7}
        maxLength={20}
      />

      <Select
        label="I am interested in"
        name="interest"
        required
        defaultValue=""
        options={[
          {
            label: "Select your requirement",
            value: "",
          },
          {
            label: "Buying a property",
            value: "Buying",
          },
          {
            label: "Selling a property",
            value: "Selling",
          },
          {
            label: "Renting a property",
            value: "Renting",
          },
          {
            label: "Property investment",
            value: "Investment",
          },
        ]}
      />

      <Textarea
        label="Your Requirements"
        name="message"
        placeholder="Tell us what you are looking for..."
        rows={4}
        required
      />

      <Button
        type="submit"
        className="w-full sm:w-auto"
      >
        Prepare Enquiry

        <ArrowUpRight size={18} strokeWidth={1.3} />
      </Button>

      {enquiry && (
        <div
          role="status"
          className="border border-white/20 p-5"
        >
          <p className="text-sm">
            Your enquiry has been prepared.
          </p>

          <p className="mt-2 text-xs leading-6 text-white/50">
            This is a frontend demonstration.
            Your enquiry has not been sent to an agency.
          </p>

          <Button
            variant="outline"
            onClick={downloadEnquiry}
            className="mt-4"
          >
            <Download size={16} />

            Download Enquiry
          </Button>
        </div>
      )}
    </form>
  );
}