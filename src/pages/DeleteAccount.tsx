import { Link } from "react-router-dom";
import SEO from "@/components/SEO";

const SUPPORT_EMAIL = "gerdbuddy2@gmail.com";
const MAILTO = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Delete my GERDBuddy account")}`;

const DeleteAccount = () => {
  return (
    <div className="bg-background text-foreground">
      <SEO
        title="Delete your GERDBuddy account"
        description="How to delete your GERDBuddy account and data, from inside the app or by email, and what is deleted."
        path="/delete-account"
      />
      <div className="mx-auto w-full max-w-screen-xl px-4 py-12">
        <div className="max-w-prose mx-auto space-y-8">
          <header className="space-y-2 opacity-0 animate-fade-in">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">GERDBuddy</p>
            <h1 className="text-3xl font-display font-bold">Delete your GERDBuddy account</h1>
            <p className="text-muted-foreground">
              You can delete your GERDBuddy account and its data at any time, on iPhone or Android.
            </p>
          </header>

          <section className="card-elevated p-6 space-y-4 opacity-0 animate-slide-up stagger-1">
            <h2 className="text-xl font-display font-semibold">Option 1: delete it in the app</h2>
            <ol className="list-decimal pl-5 space-y-2 text-muted-foreground">
              <li>Open GERDBuddy and sign in.</li>
              <li>Go to Settings.</li>
              <li>Tap "Delete GERDBuddy Account" and confirm.</li>
            </ol>
            <p className="text-muted-foreground">Your account is deleted right away.</p>
          </section>

          <section className="card-elevated p-6 space-y-4 opacity-0 animate-slide-up stagger-2">
            <h2 className="text-xl font-display font-semibold">Option 2: ask us by email</h2>
            <p className="text-muted-foreground">
              If you no longer have the app, email{" "}
              <a href={MAILTO} className="text-primary font-semibold hover:underline">
                {SUPPORT_EMAIL}
              </a>{" "}
              from the address you signed up with and ask us to delete your account. We will confirm and delete it
              within 30 days.
            </p>
          </section>

          <section className="card-elevated p-6 space-y-4 opacity-0 animate-slide-up stagger-3">
            <h2 className="text-xl font-display font-semibold">What is deleted</h2>
            <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
              <li>Your GERDBuddy account and sign-in (email and password).</li>
              <li>Your cloud backup: symptom logs, meals, scans, notes and settings.</li>
              <li>The data stored on your phone, when you delete from the app.</li>
            </ul>
          </section>

          <section className="card-elevated p-6 space-y-4 opacity-0 animate-slide-up stagger-4">
            <h2 className="text-xl font-display font-semibold">What is kept</h2>
            <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
              <li>
                Purchase and subscription records. Apple, Google and our subscription provider keep these for as long as
                billing and tax laws require.
              </li>
              <li>
                Deleting your account does not cancel a subscription. Cancel it in the App Store or Google Play
                subscription settings.
              </li>
            </ul>
            <Link to="/privacy" className="text-primary font-semibold hover:underline">
              Read the Privacy Policy
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
};

export default DeleteAccount;
