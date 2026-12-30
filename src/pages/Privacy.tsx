import SEO from "@/components/SEO";

const Privacy = () => {
  return (
    <div className="bg-background text-foreground">
      <SEO
        title="Privacy Policy"
        description="Learn what GERDBuddy stores on your device and what is processed when you use analytics, account, subscription, or AI features."
        path="/privacy"
      />
      <div className="mx-auto w-full max-w-screen-xl px-4 py-12">
        <div className="max-w-prose mx-auto space-y-8">
        <header className="space-y-2 opacity-0 animate-fade-in">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">GERDBuddy</p>
          <h1 className="text-3xl font-display font-bold">Privacy Policy</h1>
          <p className="text-muted-foreground">
            This policy explains what GERDBuddy stores locally, what leaves your device when you use connected features,
            and the choices available to you. Effective December 29, 2026.
          </p>
        </header>

        <section className="card-elevated p-6 space-y-4 opacity-0 animate-slide-up stagger-1">
          <h2 className="text-xl font-display font-semibold">Data stored on your device</h2>
          <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
            <li>Meal, symptom, medication, check-in, profile, and plan entries are stored in the app's local storage.</li>
            <li>These entries stay in local storage unless you choose a connected feature, including optional Cloud Backup. Signing in does not automatically back up or restore your logs.</li>
            <li>The app may request access to your camera or photo library when you choose a scanner feature, and notification permission when you enable reminders.</li>
          </ul>
        </section>

        <section className="card-elevated p-6 space-y-4 opacity-0 animate-slide-up stagger-2">
          <h2 className="text-xl font-display font-semibold">Connected features and service providers</h2>
          <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
            <li>
              <strong className="text-foreground">AI features:</strong> when you choose food scanning, menu scanning,
              or AI chat, the selected image, your prompt, and relevant context are sent through GERDBuddy's
              Vercel-hosted service to Google's Gemini API to produce the response. Vercel processes the request
              in transit; GERDBuddy does not store the image, prompt, health context, or response on that server.
            </li>
            <li>
              <strong className="text-foreground">AI answer reports:</strong> if you report an AI answer in the app,
              PostHog receives the text of that answer, the reason you picked, and a pseudonymous app identifier so we
              can review it. The answer may mention foods or symptoms you logged. Your photo and your question are not
              included.
            </li>
            <li>
              <strong className="text-foreground">Product analytics:</strong> PostHog receives app lifecycle and feature
              events, a pseudonymous app identifier, and limited event properties such as feature choices, symptom
              categories, severity, or scan outcome. Touch autocapture, automatic screen capture, and session replay are disabled.
            </li>
            <li>
              <strong className="text-foreground">Website analytics:</strong> this website sends PostHog a pageview
              event containing the page address, the referring site, and coarse browser and country information, so we
              can see which articles are useful and where readers arrive from. We also count clicks on GERDBuddy
              App Store links, recording the public page and broad link location, such as the header or footer.
              These clicks measure visits to the store, not installs or purchases. Autocapture and session replay
              are disabled; click measurement does not collect form contents or clicked text. We do not build a profile of
              you unless you sign in. If your browser sends a Do Not Track signal, no analytics are collected at all.
            </li>
            <li>
              <strong className="text-foreground">Accounts:</strong> if you create an account, Firebase Authentication
              processes your email address and sign-in credentials.
            </li>
            <li>
              <strong className="text-foreground">Optional Cloud Backup:</strong> when you confirm a backup,
              Google Firebase Firestore stores a copy of your meals, symptoms, medications and dose history,
              health preferences, custom foods, saved reports, relief check-ins, breathing sessions, and plan
              under your account. Only your signed-in account can access that backup through the app.
              Backups are manual snapshots: saving another replaces the previous copy. You can restore the
              copy on another phone signed into the same account. Authentication credentials, subscription
              access, and device notification permissions are not part of the backup.
            </li>
            <li>
              <strong className="text-foreground">Subscriptions:</strong> Apple (on iPhone) or Google Play (on Android) and RevenueCat
              process purchase, entitlement, and subscription identifiers. If you create an account, RevenueCat also
              receives your email address. On iPhone, if advertising attribution is enabled and you grant Apple's
              tracking permission, Meta and RevenueCat may also process device or attribution identifiers.
            </li>
          </ul>
          <p className="text-muted-foreground">
            We use these providers to operate and improve the app. We do not sell meal, symptom, photo, or chat content,
            and we do not use that content for third-party advertising.
          </p>
        </section>

        <section className="card-elevated p-6 space-y-4 opacity-0 animate-slide-up stagger-3">
          <h2 className="text-xl font-display font-semibold">Your choices</h2>
          <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
            <li>You can avoid connected AI features and continue using the local meal and symptom log.</li>
            <li>You can disable notifications in the app or in your device settings.</li>
            <li>You can use local logging without Cloud Backup. You choose when to upload, restore, replace, or delete a cloud copy in Settings → Cloud Backup.</li>
            <li>A cloud copy remains until you replace or delete it, or delete the account through the app. Clearing this phone or uninstalling the app does not delete your cloud backup.</li>
            <li>Clear All Data or Start Over removes GERDBuddy's app-owned local data. Deleting the app also removes its local storage.</li>
            <li>Local deletion does not cancel an Apple or Google Play subscription or automatically delete records already processed by a service provider.</li>
            <li>You can email us to request help with access or deletion questions for account or service data.</li>
          </ul>
        </section>

        <section className="card-elevated p-6 space-y-3 opacity-0 animate-slide-up stagger-4">
          <h2 className="text-xl font-display font-semibold">Contact</h2>
          <p className="text-muted-foreground">
            Questions about privacy? Reach out anytime at{" "}
            <a href="mailto:gerdbuddy2@gmail.com" className="text-primary font-semibold hover:underline">
              gerdbuddy2@gmail.com
            </a>
            .
          </p>
        </section>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
