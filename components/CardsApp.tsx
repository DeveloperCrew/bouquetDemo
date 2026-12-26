"use client";

import Script from "next/script";
import { useState } from "react";

// The original editor and viewer mount into #cards and handle the URL fragment.
export default function CardsApp() {
  const [failed, setFailed] = useState(false);

  return (
    <>
      <div id="cards" />
      <Script
        type="module"
        src="/assets/cards-BF6lahOk.js"
        strategy="afterInteractive"
        onError={() => setFailed(true)}
      />
      {failed && (
        <main className="broken" role="alert">
          <h1>Could not load your card</h1>
          <button className="outline" onClick={() => window.location.reload()}>
            Try again
          </button>
        </main>
      )}
    </>
  );
}
