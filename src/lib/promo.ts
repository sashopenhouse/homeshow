"use client";

import { useSyncExternalStore } from "react";

// Kessler's limited-time buy-one-get-one code for 2027 admission, announced in
// their Dec 10 2026 Christmas email and listed on the TicketSpice page as
// "valid thru 12/25" with no year. Read here as Dec 25 2026 (expiry stored as
// the following midnight US Eastern) because the show itself is April 2027, so
// a 2027 expiry would outlast the event. The email's "12/25/2027" is almost
// certainly a typo — confirm the year with Kessler.
export const PROMO = {
  code: "HSBOGO",
  label: "Buy one, get one",
  expiresAt: Date.parse("2026-12-26T05:00:00Z"),
  expiresLabel: "December 25",
};

export const TICKETS_URL =
  "https://kesslerpromotionsinc.ticketspice.com/2027-home-show-nexus-center-admission";

// Stable module-scope callbacks for useSyncExternalStore. The promo window does
// not change mid-session, so there is nothing to subscribe to.
const subscribeToPromo = () => () => {};
const getPromoSnapshot = () => Date.now() < PROMO.expiresAt;
const getPromoServerSnapshot = () => false;

// The clock is an external, non-reactive source. Reading it through
// useSyncExternalStore keeps the server snapshot (false) and the client
// snapshot separate, so the promo expires on its own without a rebuild and
// without a hydration mismatch.
export function usePromoActive() {
  return useSyncExternalStore(
    subscribeToPromo,
    getPromoSnapshot,
    getPromoServerSnapshot
  );
}
