import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, Shield, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function OtpScreen() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [countdown, setCountdown] = useState(60);
  const [isLoading, setIsLoading] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const navigate = useNavigate();
  const location = useLocation();
  const phone = location.state?.phone || "+225 07 XX XX XX XX";

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-submit when complete
    if (newOtp.every(digit => digit !== "") && value) {
      handleVerify(newOtp.join(""));
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async (code: string) => {
    setIsLoading(true);
    // Simulate verification
    await new Promise(resolve => setTimeout(resolve, 1500));
    navigate("/dashboard");
  };

  const handleResend = () => {
    setCountdown(60);
    setOtp(["", "", "", "", "", ""]);
    inputRefs.current[0]?.focus();
  };

  return (
    <div className="min-h-screen bg-background flex flex-col px-6 py-8">
      {/* Header */}
      <button 
        onClick={() => navigate(-1)}
        className="w-10 h-10 rounded-full bg-card flex items-center justify-center mb-8"
      >
        <ArrowLeft className="h-5 w-5 text-foreground" />
      </button>

      {/* Icon */}
      <div className="flex justify-center mb-8">
        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center animate-pulse-glow">
          <Shield className="w-8 h-8 text-primary" />
        </div>
      </div>

      {/* Content */}
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-foreground mb-2">
          Vérification OTP
        </h1>
        <p className="text-muted-foreground">
          Entrez le code envoyé au{" "}
          <span className="text-foreground font-medium">{phone}</span>
        </p>
      </div>

      {/* OTP Input */}
      <div className="flex justify-center gap-3 mb-8">
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => (inputRefs.current[index] = el)}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            className="w-12 h-14 text-center text-xl font-bold bg-card border-2 border-border rounded-xl text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-200"
          />
        ))}
      </div>

      {/* Resend */}
      <div className="text-center mb-8">
        {countdown > 0 ? (
          <p className="text-muted-foreground">
            Renvoyer le code dans <span className="text-primary font-medium">{countdown}s</span>
          </p>
        ) : (
          <button
            onClick={handleResend}
            className="inline-flex items-center gap-2 text-primary font-medium"
          >
            <RefreshCw className="h-4 w-4" />
            Renvoyer le code
          </button>
        )}
      </div>

      {/* Submit Button */}
      <Button
        onClick={() => handleVerify(otp.join(""))}
        disabled={otp.some(digit => !digit) || isLoading}
        className="w-full h-14 gradient-primary text-primary-foreground font-semibold text-lg rounded-xl shadow-glow hover:opacity-90 transition-all duration-200 disabled:opacity-50"
      >
        {isLoading ? (
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
            Vérification...
          </div>
        ) : (
          "Vérifier"
        )}
      </Button>
    </div>
  );
}
