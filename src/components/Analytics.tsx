// Google Analytics 4 / Google Ads : chargé seulement si NEXT_PUBLIC_GA_ID (et éventuellement NEXT_PUBLIC_GADS_ID) est défini.
import Script from "next/script";

const GA = process.env.NEXT_PUBLIC_GA_ID;
const ADS = process.env.NEXT_PUBLIC_GADS_ID;

export function Analytics() {
  const first = GA || ADS;
  if (!first) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${first}`} strategy="afterInteractive" />
      <Script id="gtag-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());${GA ? `gtag('config','${GA}');` : ""}${ADS ? `gtag('config','${ADS}');` : ""}`}
      </Script>
    </>
  );
}
