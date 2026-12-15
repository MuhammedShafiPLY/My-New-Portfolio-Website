"use client";

import React, { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";
import {
  CONSENT_OPEN_EVENT,
  CONSENT_STORAGE_KEY,
  getValidatedGaMeasurementId,
  isLocalOrDevHostname,
} from "@/lib/analytics/events";

type ConsentState = "granted" | "denied" | null;

export function GoogleAnalytics() {
  const measurementId = getValidatedGaMeasurementId();
  const pathname = usePathname();
  const lastTrackedPathRef = useRef<string | null>(null);

  const [isAllowedHost, setIsAllowedHost] = useState(false);
  const [consent, setConsent] = useState<ConsentState>(null);
  const [bannerVisible, setBannerVisible] = useState(false);

  useEffect(() => {
    if (!measurementId) return;

    const allowDev = process.env.NEXT_PUBLIC_ENABLE_DEV_ANALYTICS === "true";
    const hostOk =
      allowDev || !isLocalOrDevHostname(window.location.hostname);

    const timer = window.setTimeout(() => {
      setIsAllowedHost(hostOk);
      if (!hostOk) return;

      try {
        const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
        if (saved === "granted" || saved === "denied") {
          setConsent(saved);
          setBannerVisible(false);
          if (typeof window.gtag === "function") {
            window.gtag("consent", "update", {
              analytics_storage: saved,
            });
          }
        } else {
          setBannerVisible(true);
        }
      } catch {
        setBannerVisible(true);
      }
    }, 0);

    const handleOpenPreferences = () => {
      setBannerVisible(true);
    };

    window.addEventListener(CONSENT_OPEN_EVENT, handleOpenPreferences);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(CONSENT_OPEN_EVENT, handleOpenPreferences);
    };
  }, [measurementId]);

  useEffect(() => {
    if (!measurementId || !isAllowedHost || !pathname) return;
    if (lastTrackedPathRef.current === pathname) return;

    const timer = window.setTimeout(() => {
      if (typeof window.gtag === "function") {
        window.gtag("event", "page_view", {
          page_path: pathname,
          page_title: document.title,
        });
        lastTrackedPathRef.current = pathname;
      }
    }, 50);

    return () => window.clearTimeout(timer);
  }, [measurementId, isAllowedHost, pathname, consent]);

  if (!measurementId || !isAllowedHost) {
    return null;
  }

  const handleConsentChoice = (choice: "granted" | "denied") => {
    setConsent(choice);
    setBannerVisible(false);
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // Storage may be restricted in private browsing modes
    }

    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", {
        analytics_storage: choice,
      });
    }
  };

  return (
    <>
      <Script id="ga4-consent-and-config" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = window.gtag || gtag;
          gtag('consent', 'default', {
            'analytics_storage': 'denied',
            'ad_storage': 'denied',
            'ad_user_data': 'denied',
            'ad_personalization': 'denied',
            'wait_for_update': 500
          });
          gtag('js', new Date());
          gtag('config', '${measurementId}', {
            send_page_view: false,
            anonymize_ip: true
          });
        `}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`}
        strategy="afterInteractive"
      />

      {bannerVisible && (
        <aside
          aria-label="Analytics consent preferences"
          className="fixed bottom-4 left-4 right-4 z-[70] mx-auto max-w-md rounded-2xl border border-[#EAE2F0] bg-white/95 p-4 text-[#2D3748] shadow-[0_18px_40px_-14px_rgba(7,6,11,0.22)] backdrop-blur-md sm:right-auto"
        >
          <p className="text-xs leading-relaxed text-[#2D3748]">
            Privacy-respecting analytics helps measure site speed and enquiry UX without storing personal details.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleConsentChoice("granted")}
              className="inline-flex min-h-[44px] items-center rounded-full bg-[#AE00FF] px-4 py-2 font-mono text-xs font-medium text-white transition-colors hover:bg-[#9500DC]"
            >
              Accept Analytics
            </button>
            <button
              type="button"
              onClick={() => handleConsentChoice("denied")}
              className="inline-flex min-h-[44px] items-center rounded-full border border-[#EAE2F0] bg-[#FAF7FC] px-4 py-2 font-mono text-xs text-[#2D3748] transition-colors hover:border-[#AE00FF]/45 hover:text-[#7A00B8]"
            >
              Decline
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
