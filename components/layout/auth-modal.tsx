"use client";

import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Phone, ArrowLeft, ShieldCheck, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/utils";

type Step = "choose" | "phone" | "otp" | "success";

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="#FFC107"
        d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.6-6 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 8 3l6-6C34 5.1 29.3 3 24 3 12.4 3 3 12.4 3 24s9.4 21 21 21 21-9.4 21-21c0-1.2-.1-2.4-.4-3.5z"
      />
      <path
        fill="#FF3D00"
        d="M6.3 14.7l6.6 4.8C14.5 15.9 18.9 13 24 13c3.1 0 5.8 1.1 8 3l6-6C34 5.1 29.3 3 24 3c-7.4 0-13.8 4.1-17.1 10.1z"
      />
      <path
        fill="#4CAF50"
        d="M24 45c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 36.1 26.7 37 24 37c-5.3 0-9.7-3.4-11.3-8.1l-6.5 5C9.9 40.6 16.4 45 24 45z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4.1 5.6l6.2 5.2C40.5 36.3 43 30.6 43 24c0-1.2-.1-2.4-.4-3.5z"
      />
    </svg>
  );
}

export function AuthModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [step, setStep] = useState<Step>("choose");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => {
        setStep("choose");
        setPhone("");
        setOtp(["", "", "", "", "", ""]);
        setLoading(false);
      }, 300);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [open]);

  const handleSendOtp = () => {
    if (phone.replace(/\D/g, "").length < 10) return;
    setLoading(true);
    // Firebase Authentication: signInWithPhoneNumber(auth, `+91${phone}`, recaptchaVerifier)
    setTimeout(() => {
      setLoading(false);
      setStep("otp");
    }, 900);
  };

  const handleVerifyOtp = () => {
    if (otp.some((d) => d === "")) return;
    setLoading(true);
    // Firebase Authentication: confirmationResult.confirm(otp.join(""))
    setTimeout(() => {
      setLoading(false);
      setStep("success");
    }, 900);
  };

  const handleGoogleLogin = () => {
    setLoading(true);
    // Firebase Authentication: signInWithPopup(auth, new GoogleAuthProvider())
    setTimeout(() => {
      setLoading(false);
      setStep("success");
    }, 900);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const next = [...otp];
    next[index] = value.slice(-1);
    setOtp(next);
    if (value && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Sign in to MyMentor"
        >
          <motion.div
            className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            className="glass relative w-full max-w-md overflow-hidden rounded-3xl p-8 shadow-soft-lg"
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 24 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
          >
            <button
              onClick={onClose}
              aria-label="Close sign in modal"
              className="absolute right-5 top-5 rounded-full p-2 text-muted transition hover:bg-slate-100 hover:text-heading"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-8 flex flex-col items-center text-center">
              <Logo className="mb-6" />
              {step !== "choose" && step !== "success" && (
                <button
                  onClick={() => setStep(step === "otp" ? "phone" : "choose")}
                  aria-label="Go back"
                  className="absolute left-5 top-5 rounded-full p-2 text-muted transition hover:bg-slate-100 hover:text-heading"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
              )}
              <h3 className="text-2xl font-bold text-heading">
                {step === "choose" && "Welcome to MyMentor"}
                {step === "phone" && "Enter Phone Number"}
                {step === "otp" && "Verify OTP"}
                {step === "success" && "You're All Set"}
              </h3>
              <p className="mt-2 text-body">
                {step === "choose" && "Your lifelong career companion awaits."}
                {step === "phone" && "We'll send a one-time password to verify it's you."}
                {step === "otp" && `Enter the 6-digit code sent to +91 ${phone}`}
                {step === "success" && "Let's build your career roadmap."}
              </p>
            </div>

            <AnimatePresence mode="wait">
              {step === "choose" && (
                <motion.div
                  key="choose"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col gap-4"
                >
                  <Button
                    variant="secondary"
                    size="lg"
                    className="w-full justify-center"
                    onClick={handleGoogleLogin}
                    disabled={loading}
                  >
                    {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <GoogleIcon />}
                    Continue with Google
                  </Button>
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full justify-center"
                    onClick={() => setStep("phone")}
                  >
                    <Phone className="h-5 w-5" />
                    Continue with Phone Number
                  </Button>
                  <p className="mt-2 text-xs text-muted">
                    By continuing, you agree to MyMentor&apos;s Terms of Service and Privacy Policy.
                  </p>
                </motion.div>
              )}

              {step === "phone" && (
                <motion.div
                  key="phone"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col gap-4"
                >
                  <label htmlFor="phone-input" className="sr-only">
                    Phone number
                  </label>
                  <div className="flex items-center gap-3 rounded-2xl border border-border bg-white px-4 py-3.5 focus-within:border-primary-blue">
                    <span className="font-semibold text-body">+91</span>
                    <div className="h-5 w-px bg-border" />
                    <input
                      id="phone-input"
                      type="tel"
                      inputMode="numeric"
                      autoFocus
                      maxLength={10}
                      placeholder="98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                      className="w-full bg-transparent text-lg text-heading outline-none placeholder:text-muted"
                    />
                  </div>
                  <Button
                    size="lg"
                    className="w-full justify-center"
                    onClick={handleSendOtp}
                    disabled={loading || phone.length < 10}
                  >
                    {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Send OTP"}
                  </Button>
                </motion.div>
              )}

              {step === "otp" && (
                <motion.div
                  key="otp"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col gap-5"
                >
                  <div className="flex justify-between gap-2" role="group" aria-label="Enter 6 digit OTP">
                    {otp.map((digit, i) => (
                      <input
                        key={i}
                        ref={(el) => {
                          otpRefs.current[i] = el;
                        }}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        aria-label={`OTP digit ${i + 1}`}
                        onChange={(e) => handleOtpChange(i, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(i, e)}
                        className={cn(
                          "h-14 w-12 rounded-xl border border-border bg-white text-center text-xl font-bold text-heading outline-none transition",
                          "focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/20"
                        )}
                      />
                    ))}
                  </div>
                  <Button
                    size="lg"
                    className="w-full justify-center"
                    onClick={handleVerifyOtp}
                    disabled={loading || otp.some((d) => d === "")}
                  >
                    {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Verify & Continue"}
                  </Button>
                  <button className="text-sm font-semibold text-primary-blue hover:underline">
                    Resend OTP
                  </button>
                </motion.div>
              )}

              {step === "success" && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center gap-5 py-4"
                >
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-success">
                    <ShieldCheck className="h-10 w-10 text-white" />
                  </div>
                  <Button size="lg" className="w-full justify-center" onClick={onClose}>
                    Continue
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
