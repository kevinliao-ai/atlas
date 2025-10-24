import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section id="hero" className="relative overflow-hidden border-b">
        <div className="container mx-auto px-4 py-24 md:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-6 text-sm" variant="secondary">
              Introducing ChatGPT Atlas
            </Badge>
            <h1 className="mb-6 text-5xl font-bold tracking-tight md:text-7xl">
              The browser with ChatGPT built in
            </h1>
            <p className="mb-8 text-xl text-muted-foreground md:text-2xl">
              AI gives us a rare moment to rethink what it means to use the web.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button size="lg" className="text-base">
                Download for macOS
              </Button>
              <Button size="lg" variant="outline" className="text-base">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <p className="text-lg leading-relaxed text-muted-foreground">
            Today we're introducing ChatGPT Atlas, a new web browser built with ChatGPT at
            its core. With Atlas, ChatGPT can come with you anywhere across the web—helping you
            in the window right where you are, understanding what you're trying to do, and
            completing tasks for you.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid gap-16">
          {/* Feature 1: Works in your flow */}
          <FeatureCard
            title="Works in your flow"
            description="The new tab page is your starting point in Atlas. Ask a question or enter a URL to see faster, more useful results in one place. To explore more specific types of results beyond the chat, select from tabs for search links, images, videos, and news."
            reverse={false}
          />

          {/* Feature 2: Built around you */}
          <FeatureCard
            title="Built around you"
            description="ChatGPT can remember what you've explored and suggest what to do next, whether that's returning to past pages, digging deeper into a topic, surfacing related ideas, or automating routine tasks."
            reverse={true}
          />

          {/* Feature 3: More capability, more control */}
          <FeatureCard
            title="More capability, more control"
            description="You're in control of what ChatGPT can see and remember as you browse. You can clear specific pages, clear your entire browsing history, or open an incognito window to temporarily log out of ChatGPT."
            reverse={false}
          />
        </div>
      </section>

      {/* Agent Mode Section */}
      <section id="agent" className="border-y bg-muted/30">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-6 text-4xl font-bold md:text-5xl">
              Get work done for you
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground">
              <p>
                In Atlas, you can now ask ChatGPT to take action and do things for you right
                in your own browser. We've made agent mode work faster and natively in Atlas.
              </p>
              <p>
                Imagine you're planning a dinner party and you have a recipe in mind. You can
                give the recipe to ChatGPT and ask it to find a grocery store, add all the
                ingredients to a cart, and order them to your house. At work, you can ask
                ChatGPT to compile insights into a team brief.
              </p>
              <div className="pt-4">
                <Badge variant="secondary" className="text-sm">
                  Available in Preview for Plus, Pro, and Business users
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy & Security Section */}
      <section id="privacy" className="container mx-auto px-4 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-3xl font-bold md:text-4xl">
            Your privacy matters
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="p-6">
              <h3 className="mb-3 text-xl font-semibold">Browser Memories</h3>
              <p className="text-muted-foreground">
                Browser memories are private to your ChatGPT account and under your control.
                You can view them all in settings, archive ones that are no longer relevant,
                and clear your browsing history to delete them.
              </p>
            </Card>
            <Card className="p-6">
              <h3 className="mb-3 text-xl font-semibold">Data Control</h3>
              <p className="text-muted-foreground">
                By default, we don't use the content you browse to train our models. You have
                full control over your data preferences in settings.
              </p>
            </Card>
            <Card className="p-6">
              <h3 className="mb-3 text-xl font-semibold">Page Visibility</h3>
              <p className="text-muted-foreground">
                You can decide which sites ChatGPT can or can't see using the toggle in the
                address bar. When visibility is off, ChatGPT can't view the page content.
              </p>
            </Card>
            <Card className="p-6">
              <h3 className="mb-3 text-xl font-semibold">Parental Controls</h3>
              <p className="text-muted-foreground">
                Parental controls work in Atlas, too. Settings from ChatGPT carry over, with
                new options to control browser memories and agent mode.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* What's Next Section */}
      <section id="about" className="border-t bg-muted/30">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-6 text-3xl font-bold md:text-4xl">What's next</h2>
            <p className="mb-8 text-lg text-muted-foreground">
              We'll continue to make Atlas better, and our roadmap includes multi-profile
              support, improved developer tools, and ways Apps SDK developers can increase
              discoverability of their apps in Atlas.
            </p>
            <p className="mb-8 text-lg text-muted-foreground">
              This is just the start. We'll be shipping new features and improvements
              frequently.
            </p>
            <Button size="lg">Try Atlas Now</Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t">
        <div className="container mx-auto px-4 py-12">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <h4 className="mb-4 font-semibold">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground">
                    ChatGPT
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Atlas Browser
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    API Platform
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-semibold">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Research
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    News
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-semibold">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Support
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Safety
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Stories
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-semibold">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Terms of Use
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Cookie Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
            <p>© 2015–2025 OpenAI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

interface FeatureCardProps {
  title: string;
  description: string;
  reverse?: boolean;
}

function FeatureCard({ title, description, reverse = false }: FeatureCardProps) {
  return (
    <div
      className={`grid items-center gap-8 md:grid-cols-2 ${
        reverse ? 'md:flex-row-reverse' : ''
      }`}
    >
      <div className={reverse ? 'md:order-2' : ''}>
        <h3 className="mb-4 text-3xl font-bold md:text-4xl">{title}</h3>
        <p className="text-lg text-muted-foreground">{description}</p>
      </div>
      <div className={reverse ? 'md:order-1' : ''}>
        <Card className="aspect-video overflow-hidden bg-muted">
          <div className="flex h-full items-center justify-center">
            <p className="text-muted-foreground">{title}</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
