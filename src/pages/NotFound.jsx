import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="section text-center" style={{ minHeight: "60vh", display: "flex", alignItems: "center" }}>
      <div className="container">
        <img src="/brand/mark.svg" alt="" style={{ width: 90, margin: "0 auto 24px" }} />
        <h1 style={{ fontSize: "clamp(60px, 10vw, 120px)", color: "var(--primary)", margin: 0, lineHeight: 1 }}>404</h1>
        <h2 style={{ fontSize: 28, margin: "16px 0 12px" }}>Page not found</h2>
        <p style={{ color: "var(--muted)", marginBottom: 30 }}>The page you are looking for may have moved. Let us take you back.</p>
        <Button to="/" variant="primary">Back to Home</Button>
      </div>
    </section>
  );
}
