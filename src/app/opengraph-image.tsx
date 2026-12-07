import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

const METRICS = [
  { value: "3,200+", label: "Field Staff" },
  { value: "585+", label: "Cities" },
  { value: "10,000+", label: "PIN Codes" },
  { value: "1M+", label: "Verifications" },
] as const;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FDFDFB",
          color: "#171719",
          padding: "56px 64px",
          borderTop: "10px solid #F08030",
          borderLeft: "1px solid #DFDDD7",
          borderRight: "1px solid #DFDDD7",
          borderBottom: "1px solid #DFDDD7",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              backgroundColor: "#282828",
              color: "#FDFDFB",
              padding: "10px 20px",
              borderRadius: "9999px",
              fontSize: "18px",
              fontWeight: 600,
              letterSpacing: "0.02em",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "2px",
                backgroundColor: "#F08030",
              }}
            />
            <span>ISO 9001:2015 CERTIFIED • PAN-INDIA FIELD OPERATIONS</span>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "20px",
              fontWeight: 600,
              color: "#B0480C",
            }}
          >
            weactglobal.com
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "980px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "68px",
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.025em",
              color: "#171719",
            }}
          >
            WeAct Global
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "30px",
              fontWeight: 500,
              lineHeight: 1.35,
              color: "#575551",
            }}
          >
            PAN-India Physical Verification, Due Diligence, Merchant Audits &amp; Onsite IT
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "20px",
            width: "100%",
          }}
        >
          {METRICS.map((metric) => (
            <div
              key={metric.label}
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                backgroundColor: "#F5F3EE",
                border: "1px solid #DFDDD7",
                borderLeft: "4px solid #F08030",
                borderRadius: "10px",
                padding: "18px 22px",
                gap: "4px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  fontSize: "32px",
                  fontWeight: 700,
                  color: "#171719",
                }}
              >
                {metric.value}
              </div>
              <div
                style={{
                  display: "flex",
                  fontSize: "18px",
                  fontWeight: 500,
                  color: "#575551",
                }}
              >
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
