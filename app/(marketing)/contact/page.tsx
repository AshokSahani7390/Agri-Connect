"use client";

import React, { useState } from "react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Section className="pt-32 min-h-screen bg-gray-50/30">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 mb-4">Get In Touch</h1>
            <p className="text-sm text-gray-500 mb-6">Have questions regarding verification frameworks or subscription upgrades thresholds setups safe?</p>
            <div className="space-y-4 text-sm text-gray-600">
              <p>📍 101 AgriConnect Tower, New Delhi, India</p>
              <p>📧 support@agriconnect.com</p>
            </div>
          </div>

          {submitted ? (
            <div className="bg-white border border-green-100 p-8 rounded-2xl shadow-sm text-center flex flex-col items-center justify-center space-y-3">
              <p className="text-lg font-bold text-green-800">Message Sent Flawlessly!</p>
              <p className="text-xs text-green-600">Our representative team will email back shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm space-y-4">
              <div>
                <Label>Name</Label>
                <Input placeholder="John Doe" required />
              </div>
              <div>
                <Label>Email</Label>
                <Input type="email" placeholder="john@example.com" required />
              </div>
              <div>
                <Label>Message</Label>
                <Textarea placeholder="How can we help?" required />
              </div>
              <Button type="submit" className="w-full bg-green-700 hover:bg-green-800">Send Message</Button>
            </form>
          )}
        </div>
      </Container>
    </Section>
  );
}
