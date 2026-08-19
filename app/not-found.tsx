import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100svh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "18px",
        padding: "24px",
        textAlign: "center",
        background: "#061523",
        color: "#EAF2F9",
        fontFamily: "var(--font-inter), Inter, system-ui, sans-serif",
      }}
    >
      <p style={{ letterSpacing: "0.2em", fontSize: "12px", color: "#84D6F7", textTransform: "uppercase" }}>
        Koçay Restorasyon
      </p>
      <h1 style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif", fontSize: "clamp(1.6rem, 5vw, 2.4rem)", fontWeight: 800 }}>
        Aradığınız sayfa bulunamadı
      </h1>
      <p style={{ color: "#A9BED2", maxWidth: "30rem", lineHeight: 1.7 }}>
        Bağlantı taşınmış veya hiç var olmamış olabilir. Ana sayfadan devam edebilirsiniz.
      </p>
      <Link
        href="/"
        style={{
          marginTop: "8px",
          padding: "12px 26px",
          borderRadius: "999px",
          background: "linear-gradient(90deg, #2FA8E0, #4FBFF0)",
          color: "#062033",
          fontWeight: 800,
          textDecoration: "none",
        }}
      >
        Ana sayfaya dön
      </Link>
    </main>
  );
}
