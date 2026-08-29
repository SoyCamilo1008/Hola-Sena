export default function Home() {
  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        fontFamily: "sans-serif",
        backgroundColor: "#0f172a",
        color: "white",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "3rem", marginBottom: "1rem" }}>
        Hola SENA 👋
      </h1>
      <p style={{ fontSize: "1.2rem", color: "#94a3b8" }}>
        Aplicación publicada con Next.js + Cloudflare Tunnel
      </p>
      <p style={{ marginTop: "0.5rem", color: "#64748b" }}>
        www.camiloscode.top
      </p>
    </main>
  );
}