import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { FloralAccent, SectionDivider } from "@/components/BotanicalDecorations";
import { z } from "zod";

const emailSchema = z.string().trim().email("Please enter a valid email address").max(255);

export default function NewsletterPage() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = emailSchema.safeParse(email);
    if (!result.success) {
      toast({ title: "Invalid email", description: result.error.errors[0].message, variant: "destructive" });
      return;
    }
    const subscribers = JSON.parse(localStorage.getItem("newsletter_subscribers") || "[]");
    subscribers.push({ email: result.data, subscribed_at: new Date().toISOString() });
    localStorage.setItem("newsletter_subscribers", JSON.stringify(subscribers));
    toast({ title: "You're in!", description: "Welcome to the barelab community." });
    setEmail("");
  };

  return (
    <section className="relative flex min-h-[70vh] items-center justify-center py-20">
      <FloralAccent className="absolute left-4 top-12" />
      <FloralAccent className="absolute right-4 bottom-12" />
      <div className="container max-w-lg text-center">
        <h1 className="font-heading text-4xl font-bold text-primary md:text-5xl">Stay in Bloom</h1>
        <SectionDivider />
        <p className="text-muted-foreground leading-relaxed">
          Join our newsletter for seasonal menus, garden updates, exclusive events, and a little
          Parisian inspiration delivered to your inbox.
        </p>
        <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-sm gap-3">
          <Input
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1"
            required
          />
          <Button type="submit">Subscribe</Button>
        </form>
        <p className="mt-4 text-xs text-muted-foreground">No spam. Unsubscribe anytime.</p>
      </div>
    </section>
  );
}
