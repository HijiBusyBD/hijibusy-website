"use client";

/**
 * PaddleCheckout — Paddle.js inline overlay checkout button
 *
 * This component is intentionally INACTIVE until the following are configured:
 *   1. NEXT_PUBLIC_PADDLE_CLIENT_TOKEN — from Paddle dashboard
 *   2. NEXT_PUBLIC_PADDLE_PRICE_ID     — from Paddle > Catalog > Prices
 *   3. PADDLE_ENVIRONMENT              — "sandbox" or "production"
 *
 * When env vars are missing, the component falls back to the WhatsApp waitlist form.
 *
 * Install dependency before activating:
 *   npm install @paddle/paddle-js
 *
 * See: https://developer.paddle.com/paddlejs/overview
 */

import React, { useEffect, useState } from "react";
import { ShoppingCart, MessageSquare, AlertTriangle } from "lucide-react";
import { siteConfig } from "@/data/siteData";

interface PaddleCheckoutProps {
  productName: string;
  price: string;         // Display price, e.g. "$29"
  className?: string;
  isBengali?: boolean;
}

const CLIENT_TOKEN = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN;
const PRICE_ID = process.env.NEXT_PUBLIC_PADDLE_PRICE_ID;
const IS_CONFIGURED = Boolean(CLIENT_TOKEN && PRICE_ID);

export default function PaddleCheckout({
  productName,
  price,
  className = "",
  isBengali = false,
}: PaddleCheckoutProps) {
  const bn = isBengali ? "font-bengali" : "";
  const [paddleReady, setPaddleReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!IS_CONFIGURED) return;

    // Dynamically import Paddle.js only when configured
    // Uncomment when @paddle/paddle-js is installed:
    /*
    import("@paddle/paddle-js").then(({ initializePaddle }) => {
      initializePaddle({
        token: CLIENT_TOKEN!,
        environment: process.env.NEXT_PUBLIC_PADDLE_ENVIRONMENT === "production"
          ? "production"
          : "sandbox",
      }).then((paddleInstance) => {
        if (paddleInstance) {
          (window as any).__paddle = paddleInstance;
          setPaddleReady(true);
        }
      });
    });
    */

    // For now, mark as ready if configured — remove this line after uncommenting above
    setPaddleReady(IS_CONFIGURED);
  }, []);

  const handleCheckout = async () => {
    if (!IS_CONFIGURED || !paddleReady) return;
    setLoading(true);
    setError(null);

    try {
      // Open Paddle overlay checkout
      // Uncomment when @paddle/paddle-js is installed:
      /*
      const paddle = (window as any).__paddle;
      if (!paddle) throw new Error("Paddle not initialized");

      await paddle.Checkout.open({
        items: [{ priceId: PRICE_ID!, quantity: 1 }],
        settings: {
          displayMode: "overlay",
          theme: "dark",
          locale: "en",
          successUrl: `${siteConfig.url}/automation/starter-kit?purchased=true`,
        },
      });
      */
    } catch (err) {
      setError("Checkout unavailable. Please try again or contact support.");
      console.error("Paddle checkout error:", err);
    } finally {
      setLoading(false);
    }
  };

  // Fallback: Paddle not configured — show WhatsApp waitlist
  if (!IS_CONFIGURED) {
    return (
      <div className={`space-y-3 ${className}`}>
        <div className="flex items-start gap-2 bg-amber-500/5 border border-amber-500/20 rounded-xl px-4 py-3">
          <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
          <p className={`text-xs text-amber-200/70 ${bn}`}>
            Payment is not yet configured. Join the waitlist to be notified at launch.
          </p>
        </div>
        <a
          href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
            `HijiBusy Starter Kit — Purchase Interest\n\nProduct: ${productName}\nI would like to purchase when payment is available.`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-all ${bn}`}
        >
          <MessageSquare className="w-4 h-4" />
          Register purchase interest via WhatsApp
        </a>
      </div>
    );
  }

  // Active checkout button
  return (
    <div className={`space-y-3 ${className}`}>
      <button
        onClick={handleCheckout}
        disabled={loading || !paddleReady}
        className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm transition-all ${bn}`}
      >
        <ShoppingCart className="w-4 h-4" />
        {loading
          ? "Opening checkout…"
          : `Buy Now — ${price}`}
      </button>

      {error && (
        <p className="text-xs text-red-400">{error}</p>
      )}

      <p className={`text-xs text-gray-500 ${bn}`}>
        Secure checkout via Paddle · Tax included · Download delivered by email
      </p>
    </div>
  );
}
