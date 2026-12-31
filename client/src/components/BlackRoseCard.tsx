const cardFrame = "/tenant-card.svg";
import SarIcon from "@/components/sar-icon";

interface BlackRoseCardProps {
  phone?: string;
  points?: number;
  sarValue?: number | string;
  customerName?: string;
  className?: string;
}

export default function BlackRoseCard({
  phone,
  points = 0,
  sarValue,
  customerName,
  className = "",
}: BlackRoseCardProps) {
  const displayPhone = phone
    ? phone.replace(/^\+?966|^00966/, "966").replace(/^0(\d{9})$/, "966$1")
    : "966XXXXXXXXX";

  const sarNum =
    typeof sarValue === "number"
      ? sarValue
      : typeof sarValue === "string"
      ? parseFloat(sarValue) || 0
      : points * 0.02;

  const displaySar = sarNum.toLocaleString("en-SA", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <div
      className={`relative overflow-hidden select-none ${className}`}
      style={{
        width: "100%",
        aspectRatio: "85.6 / 53.98",
        borderRadius: 22,
        backgroundImage: `url(${cardFrame})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        boxShadow:
          "0 18px 42px rgba(55,35,22,0.18), 0 0 0 1px rgba(198,90,30,0.16)",
      }}
      data-testid="loyalty-card"
    >
      {/* Middle: Phone number + name */}
      <div
        style={{
          position: "absolute",
          top: "54%",
          left: "7%",
          right: "7%",
          transform: "translateY(-50%)",
        }}
      >
        <p
          dir="ltr"
          style={{
            color: "#24160f",
            fontWeight: 700,
            fontSize: "clamp(11px, 3vw, 18px)",
            letterSpacing: "0.18em",
            margin: 0,
            fontFamily: "'Courier New', 'Trebuchet MS', monospace",
          }}
          data-testid="text-phone-display"
        >
          {displayPhone}
        </p>
        {customerName && (
          <p
            style={{
              color: "#5c473b",
              fontSize: "clamp(7px, 1.6vw, 11px)",
              margin: "5px 0 0",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            {customerName}
          </p>
        )}
      </div>

      {/* Bottom: Points + SAR */}
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          left: "7%",
          right: "7%",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
        }}
      >
        <div>
          <p
            style={{
              color: "#6b5a4c",
              fontSize: "clamp(5px, 1.3vw, 8px)",
              letterSpacing: "0.35em",
              margin: 0,
              textTransform: "uppercase",
            }}
          >
            Points
          </p>
          <p
            style={{
              color: "#9c3d12",
              fontWeight: 900,
              fontSize: "clamp(20px, 5.2vw, 32px)",
              margin: 0,
              lineHeight: 1,
            }}
            data-testid="text-points"
          >
            {points.toLocaleString()}
          </p>
        </div>

        <div style={{ textAlign: "right" }}>
          <p
            style={{
              color: "#6b5a4c",
              fontSize: "clamp(5px, 1.3vw, 8px)",
              letterSpacing: "0.25em",
              margin: 0,
              textTransform: "uppercase",
            }}
          >
            Value
          </p>
          <p
            style={{
              color: "#24160f",
              fontSize: "clamp(10px, 2.4vw, 14px)",
              margin: 0,
              fontFamily: "monospace",
              letterSpacing: "0.04em",
            }}
            data-testid="text-sar-value"
          >
            {displaySar} <SarIcon size={13} className="inline-block align-middle opacity-90" />
          </p>
        </div>
      </div>
    </div>
  );
}
