"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Calendar, Users, Clock, Loader2 } from "lucide-react";
import { useOrderBag } from "@/components/OrderBagProvider";
import { formatPrice } from "@/data/menu";
import { EASE_EXPO, SplitHeading } from "@/components/motion/primitives";

const TIME_SLOTS = ["12:00 PM", "1:30 PM", "6:00 PM", "7:30 PM", "9:00 PM"];

interface Confirmation {
  confirmationId: string;
  name: string;
  guests: number;
  date: string;
  time: string;
}

export default function ReservePage() {
  const { items, subtotal, clearBag } = useOrderBag();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState("2026-12-28");
  const [time, setTime] = useState("7:30 PM");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          guests,
          date,
          time,
          notes,
          preOrder: items.map((i) => ({ slug: i.dish.slug, name: i.dish.name, qty: i.qty })),
        }),
      });
      if (res.status === 404 || res.status === 405) {
        // Static export fallback (e.g., GitHub Pages without Node runtime)
        setConfirmation({
          confirmationId: `TSK-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
          name,
          guests,
          date,
          time,
        });
        clearBag();
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not complete reservation.");
        return;
      }
      setConfirmation(data);
      clearBag();
    } catch {
      // Static demo fallback when API route is not reachable
      setConfirmation({
        confirmationId: `TSK-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
        name,
        guests,
        date,
        time,
      });
      clearBag();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="pt-32 pb-24 px-[var(--gutter)] bg-[var(--sumi)] min-h-screen">
      <div className="max-w-[1160px] mx-auto">
        <div className="mb-12">
          <span className="font-jp text-sm tracking-[0.28em] text-[var(--yuzu)] block mb-3">
            ご予約 · COUNTER RESERVATIONS
          </span>
          <SplitHeading
            as="h1"
            text="Save A Seat At The Fire"
            className="text-[clamp(3rem,6.5vw,6rem)] text-[var(--washi)]"
          />
        </div>

        <AnimatePresence mode="wait">
          {confirmation ? (
            <motion.div
              key="confirmed"
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: EASE_EXPO }}
              className="panel bg-[var(--matcha)] text-[var(--washi)] p-10 sm:p-16 text-center space-y-5"
            >
              <CheckCircle2 className="w-16 h-16 text-[var(--yuzu)] mx-auto" />
              <p className="font-jp text-sm tracking-[0.25em] text-[var(--yuzu)]">
                予約完了 · CONFIRMED
              </p>
              <h2 className="font-display text-5xl sm:text-6xl">
                See You Soon, {confirmation.name}
              </h2>
              <p className="text-lg text-[var(--washi)]/85">
                Table for <strong>{confirmation.guests}</strong> on{" "}
                <strong>{confirmation.date}</strong> at <strong>{confirmation.time}</strong>
              </p>
              <p className="inline-block rounded-full bg-[var(--sumi)] text-[var(--yuzu)] px-5 py-2 text-sm font-mono">
                Ref: {confirmation.confirmationId}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
            >
              <form
                onSubmit={handleSubmit}
                className="lg:col-span-7 panel bg-[var(--washi)] text-[var(--sumi)] p-7 sm:p-10 space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] mb-2">
                      Full Name
                    </label>
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Kenji Sato"
                      className="w-full h-12 px-4 rounded-xl border border-[var(--sumi)]/20 bg-white focus:outline-none focus:ring-2 focus:ring-[var(--persimmon)]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] mb-2">
                      Email
                    </label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full h-12 px-4 rounded-xl border border-[var(--sumi)]/20 bg-white focus:outline-none focus:ring-2 focus:ring-[var(--persimmon)]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] mb-2">
                      <Calendar className="w-3.5 h-3.5" /> Date
                    </label>
                    <input
                      required
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full h-12 px-4 rounded-xl border border-[var(--sumi)]/20 bg-white focus:outline-none focus:ring-2 focus:ring-[var(--persimmon)]"
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] mb-2">
                      <Users className="w-3.5 h-3.5" /> Guests
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full h-12 px-4 rounded-xl border border-[var(--sumi)]/20 bg-white focus:outline-none focus:ring-2 focus:ring-[var(--persimmon)]"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? "Guest" : "Guests"}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] mb-2">
                    <Clock className="w-3.5 h-3.5" /> Seating Time
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        type="button"
                        key={slot}
                        onClick={() => setTime(slot)}
                        className={`h-10 px-4 rounded-full text-xs font-bold transition-colors ${
                          time === slot
                            ? "bg-[var(--sumi)] text-[var(--yuzu)]"
                            : "border border-[var(--sumi)]/25 hover:border-[var(--sumi)]"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] mb-2">
                    Allergies or Notes (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Extra egg, counter seat preference, celebrating a birthday..."
                    className="w-full p-4 rounded-xl border border-[var(--sumi)]/20 bg-white focus:outline-none focus:ring-2 focus:ring-[var(--persimmon)] resize-none"
                  />
                </div>

                {error && (
                  <p className="text-sm font-semibold text-[var(--persimmon)]">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-14 rounded-full bg-[var(--sumi)] text-[var(--yuzu)] font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-2 hover:bg-[var(--persimmon)] hover:text-[var(--washi)] active:scale-[0.98] disabled:opacity-60 transition-[background-color,color,transform] duration-200"
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                  {loading ? "Confirming..." : "Confirm Reservation"}
                </button>
              </form>

              {/* Pre-order Summary */}
              <aside className="lg:col-span-5 panel bg-[var(--sumi-soft)] border border-white/10 p-7 sm:p-8 space-y-5">
                <h2 className="font-display text-3xl text-[var(--yuzu)]">
                  Pre-Order Bowl Summary
                </h2>
                {items.length === 0 ? (
                  <p className="text-sm text-[var(--washi)]/70 leading-relaxed">
                    No bowls added yet. You can still reserve seats and order straight from the
                    counter when you arrive.
                  </p>
                ) : (
                  <>
                    <ul className="divide-y divide-dashed divide-white/15 text-sm">
                      {items.map(({ dish, qty }) => (
                        <li key={dish.slug} className="py-3 flex justify-between gap-4">
                          <span>
                            {qty}× <strong>{dish.name}</strong>
                          </span>
                          <span className="text-[var(--yuzu)] font-bold">
                            {formatPrice(dish.price * qty)}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-4 border-t border-white/15 flex justify-between text-lg font-bold">
                      <span>Estimated Total</span>
                      <span className="text-[var(--yuzu)]">{formatPrice(subtotal)}</span>
                    </div>
                  </>
                )}
                <div className="pt-4 text-xs text-[var(--washi)]/55 space-y-1">
                  <p>Handled via Next.js App Router API Route:</p>
                  <code className="text-[var(--yuzu)]">POST /api/reservations</code>
                </div>
              </aside>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
