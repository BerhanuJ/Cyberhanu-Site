import "./security-order.css";

/** Drafted from the quiz's five topics and tips. BJ hasn't reviewed the order or the words. */
const securityOrder: { title: string; body: string }[] = [
  {
    title: "Give every account its own password",
    body: "Let a password manager create and remember a long, different one for each account. Then turn on two-step verification, starting with your email.",
  },
  {
    title: "Turn on automatic updates",
    body: "Do it for your phone, computer, browser and apps. Updates close holes that criminals already know about.",
  },
  {
    title: "Leave surprise links and files alone",
    body: "Don’t use the link in a message you didn’t expect. Open the app, or type the address yourself, and check there.",
  },
  {
    title: "Download from the source",
    body: "Use your device’s app store or the maker’s own site. Skip download ads and free copies of paid apps.",
  },
  {
    title: "Hang up on pressure",
    body: "If a caller wants money or a code right now, hang up. Call back on a number you already have.",
  },
];

/**
 * Archived: not on the site. To bring it back, render it in app/about/page.tsx.
 */
export function SecurityOrderSection() {
  return (
    <section className="about-section" aria-labelledby="order-heading">
      <div className="site-shell">
        <div className="about-head" data-reveal>
          <h2 id="order-heading">
            <span className="keep-case">BJ’s</span>{" "}
            <span className="title-label">security order</span>
          </h2>
          <p>Five habits, in the order to fix them.</p>
        </div>
        <ol className="about-list about-steps">
          {securityOrder.map((step, index) => (
            <li key={step.title} data-reveal>
              <details name="security-order" open={index === 0}>
                <summary>
                  <span className="about-number">{index + 1}</span>
                  {step.title}
                </summary>
                <p>{step.body}</p>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
