import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Star } from "lucide-react";
import { BARBERS, SERVICES, TIME_SLOTS } from "@/data/constants";
import Navbar from "@/components/Navbar";
import { SectionLabel } from "@/components/SectionLabel";

const stepVariants = {
  enter: { opacity: 0, y: 28 },
  center: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -28 },
};

function addDays(base: Date, days: number) {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  d.setHours(0, 0, 0, 0);
  return d;
}

const BookingPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preselectedBarber = searchParams.get("barber");
  const preselectedService = searchParams.get("service");

  const validBarber =
    preselectedBarber && BARBERS.some((b) => b.id === preselectedBarber) ? preselectedBarber : null;
  const validService =
    preselectedService && SERVICES.some((s) => s.id === preselectedService) ? preselectedService : null;

  const initialStep = validBarber && validService ? 3 : validBarber ? 2 : 1;

  const [step, setStep] = useState(initialStep);
  const [selectedBarber, setSelectedBarber] = useState<string | null>(validBarber);
  const [selectedService, setSelectedService] = useState<string | null>(validService);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [visitType, setVisitType] = useState("in-shop");
  const [notes, setNotes] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [waitlistEmail, setWaitlistEmail] = useState("");

  const fullyBookedDates = useMemo(
    () => [addDays(new Date(), 4), addDays(new Date(), 11)],
    [],
  );

  const isFullyBooked = (date: Date) =>
    fullyBookedDates.some((d) => d.toDateString() === date.toDateString());

  const barber = BARBERS.find((b) => b.id === selectedBarber);
  const service = SERVICES.find((s) => s.id === selectedService);

  const firstStep = validBarber ? 2 : 1;
  const totalBeforeConfirm = validBarber ? 5 : 6;
  const displayStep = step < 7 ? step - firstStep + 1 : null;

  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => s - 1);

  const handleConfirm = () => setStep(7);

  const showBack = step > firstStep && step < 7;

  return (
    <div className="site-canvas min-h-screen bg-background text-foreground relative z-[1]">
      <Navbar />
      <div className="pt-28 pb-16 px-4 sm:px-6 max-w-3xl mx-auto w-full overflow-x-hidden">
        {step < 7 && (
          <div className="flex items-center justify-between mb-8 gap-4">
            <div className="min-w-[5rem]">
              {showBack ? (
                <Button
                  type="button"
                  variant="ghost"
                  onClick={prevStep}
                  className="font-body text-ink-soft hover:text-ink hover:bg-primary/10 px-0"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" /> Back
                </Button>
              ) : null}
            </div>
            <span className="font-body text-xs sm:text-sm text-ink-soft tracking-widest uppercase text-center flex-1">
              {displayStep != null ? (
                <>
                  Step {displayStep} of {totalBeforeConfirm}
                </>
              ) : null}
            </span>
            <div className="min-w-[5rem]" />
          </div>
        )}

        <div className="overflow-hidden min-h-[420px]">
          <AnimatePresence mode="wait">
            {step === 1 && !validBarber && (
              <motion.div
                key="step1"
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <SectionLabel text="Choose your barber" className="mb-2" />
                <h2 className="font-display text-3xl md:text-4xl font-semibold text-center text-ink mb-10">
                  Select your artist
                </h2>
                <div className="space-y-4">
                  {BARBERS.map((b) => (
                    <Card
                      key={b.id}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedBarber(b.id);
                        }
                      }}
                      className={`cursor-pointer border-[1.5px] rounded-2xl bg-card text-card-foreground shadow-sm transition-all ${
                        selectedBarber === b.id ? "border-primary ring-2 ring-primary/30" : "border-secondary-tint2 hover:border-primary/40"
                      }`}
                      onClick={() => setSelectedBarber(b.id)}
                    >
                      <CardContent className="flex items-center gap-4 p-4 sm:p-5">
                        <img
                          src={b.image}
                          alt=""
                          className="w-16 h-16 rounded-full object-cover border-2 border-secondary-tint2 shrink-0"
                        />
                        <div className="flex-1 text-left min-w-0">
                          <h3 className="font-display text-lg text-ink">{b.name}</h3>
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {b.specialty.map((s) => (
                              <Badge key={s} className="bg-primary text-primary-foreground border-0 font-body text-[0.65rem]">
                                {s}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="flex gap-0.5 shrink-0" aria-hidden>
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3.5 h-3.5 ${i < b.rating ? "fill-accent text-accent" : "text-neutral-shade2"}`}
                            />
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <Button
                  type="button"
                  onClick={nextStep}
                  disabled={!selectedBarber}
                  className="w-full mt-8 bg-primary text-primary-foreground hover:bg-primary-shade1 font-body tracking-wider uppercase rounded-full py-6"
                >
                  Continue
                </Button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <SectionLabel text="Select service" className="mb-2" />
                <h2 className="font-display text-3xl md:text-4xl font-semibold text-center text-ink mb-10">
                  What do you need?
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {SERVICES.map((s) => (
                    <Card
                      key={s.id}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedService(s.id);
                        }
                      }}
                      className={`cursor-pointer border-[1.5px] rounded-2xl bg-card text-card-foreground transition-all ${
                        selectedService === s.id ? "border-primary ring-2 ring-primary/30 shadow-md" : "border-secondary-tint2 hover:border-primary/40"
                      }`}
                      onClick={() => setSelectedService(s.id)}
                    >
                      <CardContent className="p-5 space-y-3 text-left">
                        <div className="flex justify-between items-start gap-2">
                          <Badge className="bg-secondary-tint3 text-secondary-foreground border-0 font-body text-[0.65rem] uppercase tracking-wide">
                            {s.duration}
                          </Badge>
                          <span className="font-display text-xl font-semibold text-accent">${s.price}</span>
                        </div>
                        <h3 className="font-display text-lg text-ink leading-tight">{s.name}</h3>
                        <p className="font-body text-sm text-body-muted leading-relaxed">{s.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <Button
                  type="button"
                  onClick={nextStep}
                  disabled={!selectedService}
                  className="w-full mt-8 bg-primary text-primary-foreground hover:bg-primary-shade1 font-body tracking-wider uppercase rounded-full py-6"
                >
                  Continue
                </Button>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <SectionLabel text="Pick date & time" className="mb-2" />
                <h2 className="font-display text-3xl md:text-4xl font-semibold text-center text-ink mb-10">
                  When works best?
                </h2>
                <div className="flex flex-col items-center gap-8">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                    className="w-full max-w-[min(100%,22rem)] sm:max-w-none border-secondary-tint2 bg-card text-card-foreground shadow-md border-2"
                    classNames={{
                      caption_label: "text-base font-semibold text-ink font-display tracking-wide",
                      nav_button:
                        "inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-primary/25 bg-card text-ink hover:bg-primary hover:text-primary-foreground",
                    }}
                  />

                  {selectedDate && isFullyBooked(selectedDate) ? (
                    <div className="w-full rounded-2xl border-2 border-accent bg-accent-tint3 p-6 text-center space-y-4">
                      <p className="font-body font-semibold text-ink">This day is fully booked</p>
                      <p className="font-body text-sm text-body-muted">
                        Join our waitlist — we&apos;ll notify you if a seat opens.
                      </p>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <Input
                          placeholder="Your email"
                          value={waitlistEmail}
                          onChange={(e) => setWaitlistEmail(e.target.value)}
                          className="rounded-full flex-1"
                        />
                        <Button
                          type="button"
                          className="rounded-full bg-accent text-accent-foreground hover:bg-accent-shade1 font-body shrink-0"
                        >
                          Join waitlist
                        </Button>
                      </div>
                    </div>
                  ) : selectedDate ? (
                    <div className="w-full">
                      <h3 className="font-body text-xs tracking-[0.2em] uppercase text-ink mb-4">Available times</h3>
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                        {TIME_SLOTS.map((time) => (
                          <Button
                            key={time}
                            type="button"
                            variant="outline"
                            onClick={() => setSelectedTime(time)}
                            className={`rounded-full font-body text-sm border-2 transition-colors ${
                              selectedTime === time
                                ? "bg-primary text-primary-foreground border-primary hover:bg-primary-shade1 hover:text-primary-foreground"
                                : "bg-card text-ink border-secondary-tint2 hover:bg-primary hover:text-primary-foreground hover:border-primary"
                            }`}
                          >
                            {time}
                          </Button>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
                <Button
                  type="button"
                  onClick={nextStep}
                  disabled={!selectedDate || !selectedTime || (selectedDate ? isFullyBooked(selectedDate) : false)}
                  className="w-full mt-8 bg-primary text-primary-foreground hover:bg-primary-shade1 font-body tracking-wider uppercase rounded-full py-6"
                >
                  Continue
                </Button>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <SectionLabel text="Visit type" className="mb-2" />
                <h2 className="font-display text-3xl md:text-4xl font-semibold text-center text-ink mb-10">
                  Where should we meet?
                </h2>
                <Tabs value={visitType} onValueChange={setVisitType} className="w-full">
                  <TabsList className="w-full h-12 rounded-full bg-neutral-shade1 p-1 border border-secondary-tint2">
                    <TabsTrigger
                      value="in-shop"
                      className="flex-1 rounded-full font-body tracking-wide text-ink data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm"
                    >
                      In-Shop
                    </TabsTrigger>
                    <TabsTrigger
                      value="home-visit"
                      className="flex-1 rounded-full font-body tracking-wide text-ink data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm"
                    >
                      Home Visit
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="in-shop" className="mt-6 rounded-2xl border border-secondary-tint2 bg-card p-6">
                    <p className="font-body text-body-muted leading-relaxed">
                      Visit us at the atelier. Soft light, botanical calm, and a drink while you settle in.
                    </p>
                  </TabsContent>
                  <TabsContent value="home-visit" className="mt-6 rounded-2xl border border-secondary-tint2 bg-card p-6">
                    <p className="font-body text-body-muted leading-relaxed">
                      We bring the full setup to you. A convenience fee applies and service is available within our coverage zone.
                    </p>
                  </TabsContent>
                </Tabs>
                <Button
                  type="button"
                  onClick={nextStep}
                  className="w-full mt-8 bg-primary text-primary-foreground hover:bg-primary-shade1 font-body tracking-wider uppercase rounded-full py-6"
                >
                  Continue
                </Button>
              </motion.div>
            )}

            {step === 5 && (
              <motion.div
                key="step5"
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <SectionLabel text="Final details" className="mb-2" />
                <h2 className="font-display text-3xl md:text-4xl font-semibold text-center text-ink mb-10">
                  Anything else?
                </h2>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="booking-notes" className="font-body text-ink">
                      Special requests
                    </Label>
                    <Textarea
                      id="booking-notes"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Preferences, allergies, or notes for your barber…"
                      className="rounded-2xl min-h-[120px]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="booking-promo" className="font-body text-ink">
                      Promo code
                    </Label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <Input
                        id="booking-promo"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        placeholder="Enter code"
                        className="rounded-full flex-1"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        className="rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-body shrink-0"
                      >
                        Apply
                      </Button>
                    </div>
                  </div>
                </div>
                <Button
                  type="button"
                  onClick={nextStep}
                  className="w-full mt-8 bg-primary text-primary-foreground hover:bg-primary-shade1 font-body tracking-wider uppercase rounded-full py-6"
                >
                  Review booking
                </Button>
              </motion.div>
            )}

            {step === 6 && (
              <motion.div
                key="step6"
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <SectionLabel text="Review" className="mb-2" />
                <h2 className="font-display text-3xl md:text-4xl font-semibold text-center text-ink mb-10">
                  Confirm your booking
                </h2>
                <Card className="border-[1.5px] border-secondary-tint2 rounded-2xl bg-card shadow-sm">
                  <CardContent className="p-6 space-y-4">
                    <SummaryRow label="Barber" value={barber?.name || ""} />
                    <SummaryRow label="Service" value={`${service?.name || ""} — $${service?.price ?? ""}`} />
                    <SummaryRow
                      label="Date"
                      value={
                        selectedDate?.toLocaleDateString("en-US", {
                          weekday: "long",
                          month: "long",
                          day: "numeric",
                        }) || ""
                      }
                    />
                    <SummaryRow label="Time" value={selectedTime || ""} />
                    <SummaryRow label="Visit type" value={visitType === "in-shop" ? "In-Shop" : "Home Visit"} />
                    {notes ? <SummaryRow label="Notes" value={notes} /> : null}
                    {promoCode ? <SummaryRow label="Promo code" value={promoCode} /> : null}
                  </CardContent>
                </Card>
                <Button
                  type="button"
                  onClick={handleConfirm}
                  className="w-full mt-8 bg-primary text-primary-foreground hover:bg-primary-shade1 font-body tracking-wider uppercase rounded-full py-6 text-base"
                >
                  Confirm booking
                </Button>
              </motion.div>
            )}

            {step === 7 && (
              <motion.div
                key="step7"
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.32 }}
                className="flex flex-col items-center text-center pt-6 md:pt-10"
              >
                <motion.div
                  className="relative w-32 h-32 mb-8"
                  initial={{ scale: 0.85 }}
                  animate={{ scale: [0.85, 1.08, 1] }}
                  transition={{ duration: 0.55, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
                >
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <motion.path
                      d="M 50 5 A 45 45 0 1 1 49.95 5"
                      fill="none"
                      stroke="hsl(42 54% 51%)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.65, ease: "easeInOut" }}
                    />
                    <motion.path
                      d="M30 50 L45 65 L72 35"
                      fill="none"
                      stroke="hsl(199 28% 61%)"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.5, delay: 0.55, ease: "easeOut" }}
                    />
                  </svg>
                </motion.div>

                <motion.h2
                  className="font-display text-3xl md:text-4xl font-semibold text-primary mb-2"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.05 }}
                >
                  You&apos;re all set
                </motion.h2>
                <motion.p
                  className="font-body text-body-muted mb-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                >
                  Your appointment is reserved — we can&apos;t wait to welcome you.
                </motion.p>

                <motion.div
                  className="w-full max-w-md space-y-3 mb-10 text-left"
                  initial="hidden"
                  animate="show"
                  variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: 0.08, delayChildren: 1.25 } },
                  }}
                >
                  {[
                    { label: "Barber", value: barber?.name || "" },
                    { label: "Service", value: service?.name || "" },
                    {
                      label: "Date",
                      value:
                        selectedDate?.toLocaleDateString("en-US", {
                          weekday: "long",
                          month: "long",
                          day: "numeric",
                        }) || "",
                    },
                    { label: "Time", value: selectedTime || "" },
                  ].map((row) => (
                    <motion.div
                      key={row.label}
                      variants={{
                        hidden: { opacity: 0, y: 12 },
                        show: { opacity: 1, y: 0 },
                      }}
                    >
                      <SummaryRow label={row.label} value={row.value} />
                    </motion.div>
                  ))}
                </motion.div>

                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.85 }}>
                  <Button
                    type="button"
                    onClick={() => navigate("/")}
                    className="bg-primary text-primary-foreground hover:bg-primary-shade1 font-body tracking-wider uppercase rounded-full px-10"
                  >
                    Back to Home
                  </Button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const SummaryRow = ({ label, value }: { label: string; value: string }) => (
  <div className="flex justify-between items-start gap-4">
    <span className="font-body text-xs tracking-[0.2em] uppercase text-accent shrink-0">{label}</span>
    <span className="font-body text-ink text-right">{value}</span>
  </div>
);

export default BookingPage;
