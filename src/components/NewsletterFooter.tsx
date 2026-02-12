import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const emailSchema = z.string().trim().email("Please enter a valid email address").max(255);

export function NewsletterFooter() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = emailSchema.safeParse(email);
    if (!result.success) {
      toast({ title: "Invalid email", description: result.error.errors[0].message, variant: "destructive" });
      return;
    }
    // Store locally
    const subscribers = JSON.parse(localStorage.getItem("newsletter_subscribers") || "[]");
    subscribers.push({ email: result.data, subscribed_at: new Date().toISOString() });
    localStorage.setItem("newsletter_subscribers", JSON.stringify(subscribers));
    toast({ title: "Welcome!", description: "You've been added to our newsletter." });
    setEmail("");
  };

  return (
    <div>
      <h4 className="mb-3 font-heading text-sm font-semibold uppercase tracking-wider">Newsletter</h4>
      <p className="mb-3 text-sm text-muted-foreground">Stay in bloom with our latest news.</p>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <Input
          type="email"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-9 text-sm"
          required
        />
        <Button type="submit" size="sm" className="shrink-0">
          Subscribe
        </Button>
      </form>
    </div>
  );
}
