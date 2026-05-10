import { ImageResponse } from "next/og";

export const alt = "Cartwave — Soluções de pagamento completas para empresas";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "hsl(194 65% 24%)",
          padding: "60px",
        }}
      >
        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            color: "hsl(158 67% 53%)",
            letterSpacing: "-2px",
            marginBottom: "24px",
          }}
        >
          Cartwave
        </div>
        <div
          style={{
            fontSize: 28,
            color: "rgba(255,255,255,0.85)",
            textAlign: "center",
            maxWidth: "800px",
            lineHeight: 1.5,
          }}
        >
          Instituição de Pagamento regulamentada. APIs de Pix, emissão de boletos, split de pagamentos e checkout customizável.
        </div>
      </div>
    ),
    size,
  );
}
