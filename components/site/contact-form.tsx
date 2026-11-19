"use client";

import { useState } from "react";
import { submitInquiry, type InquiryInput } from "@/lib/actions/inquiry";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Send, Loader2, CheckCircle2 } from "lucide-react";

export function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<InquiryInput>({
    name: "",
    email: "",
    projectType: "Full-Stack Web App",
    budget: "$1,000 - $3,000",
    message: "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setLoading(true);

    try {
      const res = await submitInquiry(formData);
      if (!res.success) {
        toast.error(res.error || "Failed to send message. Please try again.");
        setLoading(false);
        return;
      }

      setSubmitted(true);
      toast.success("Thank you! Your message has been sent successfully.");
    } catch {
      toast.error("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-8 text-center space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="text-xl font-bold text-slate-900">Message Received!</h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          Thank you for reaching out. I review all inquiries carefully and will get back to you within 24 hours.
        </p>
        <Button
          variant="outline"
          onClick={() => {
            setSubmitted(false);
            setFormData({
              name: "",
              email: "",
              projectType: "Full-Stack Web App",
              budget: "$1,000 - $3,000",
              message: "",
            });
          }}
          className="border-emerald-200 text-emerald-700 hover:bg-emerald-100/50"
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="name" className="text-xs font-semibold text-slate-700">
            Your Name *
          </Label>
          <Input
            id="name"
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            disabled={loading}
            className="border-slate-200 focus-visible:ring-blue-600"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="email" className="text-xs font-semibold text-slate-700">
            Email Address *
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="john@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            disabled={loading}
            className="border-slate-200 focus-visible:ring-blue-600"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="projectType" className="text-xs font-semibold text-slate-700">
            Project Type
          </Label>
          <Select
            value={formData.projectType}
            onValueChange={(val) =>
              val && setFormData({ ...formData, projectType: val })
            }
            disabled={loading}
          >
            <SelectTrigger id="projectType" className="border-slate-200">
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Full-Stack Web App">Full-Stack Web App</SelectItem>
              <SelectItem value="Startup MVP">Startup MVP</SelectItem>
              <SelectItem value="API & Backend Engineering">API & Backend</SelectItem>
              <SelectItem value="Performance Optimization">Performance & Polish</SelectItem>
              <SelectItem value="Other">Other / Consulting</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="budget" className="text-xs font-semibold text-slate-700">
            Estimated Budget
          </Label>
          <Select
            value={formData.budget}
            onValueChange={(val) =>
              val && setFormData({ ...formData, budget: val })
            }
            disabled={loading}
          >
            <SelectTrigger id="budget" className="border-slate-200">
              <SelectValue placeholder="Select budget" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="< $1,000">&lt; $1,000</SelectItem>
              <SelectItem value="$1,000 - $3,000">$1,000 - $3,000</SelectItem>
              <SelectItem value="$3,000 - $5,000">$3,000 - $5,000</SelectItem>
              <SelectItem value="$5,000+">$5,000+</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="message" className="text-xs font-semibold text-slate-700">
          Project Details *
        </Label>
        <Textarea
          id="message"
          rows={5}
          placeholder="Tell me about your product vision, timeline, key features, and any technical preferences..."
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          required
          disabled={loading}
          className="border-slate-200 focus-visible:ring-blue-600 resize-none"
        />
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-xl shadow-sm transition-all"
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Sending Message...
          </>
        ) : (
          <>
            <Send className="mr-2 h-4 w-4" />
            Send Message
          </>
        )}
      </Button>
    </form>
  );
}
