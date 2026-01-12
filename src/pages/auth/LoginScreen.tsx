import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Phone, ArrowRight, Car } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginScreen() {
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length >= 8) {
      navigate("/otp", { state: { phone } });
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pt-12 pb-8">
        {/* Logo */}
        <div className="mb-8 animate-float">
          <div className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center shadow-glow">
            <Car className="w-10 h-10 text-primary-foreground" />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-foreground mb-2 text-center">
          <span>VTC Driver</span>
        </h1>
        <p className="text-muted-foreground text-center mb-12">
          Gérez vos courses et versements en toute simplicité
        </p>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Numéro de téléphone
            </label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="tel"
                placeholder="+225 07 XX XX XX XX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="pl-12 h-14 bg-card border-border text-foreground placeholder:text-muted-foreground rounded-xl text-lg"
              />
            </div>
          </div>

          <Button
            type="submit"
            className="w-full h-14 gradient-primary text-primary-foreground font-semibold text-lg rounded-xl shadow-glow hover:opacity-90 transition-all duration-200"
            disabled={phone.length < 8}
          >
            Continuer
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </form>

        <p className="mt-8 text-sm text-muted-foreground text-center">
          En continuant, vous acceptez nos{" "}
          <span className="text-primary">Conditions d'utilisation</span>
        </p>
      </div>

      {/* Footer */}
      <div className="pb-8 px-6">
        <div className="flex items-center justify-center gap-4">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Orange_logo.svg/1200px-Orange_logo.svg.png" 
            alt="Orange" 
            className="h-6 opacity-50"
          />
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/New-mtn-logo.svg/1200px-New-mtn-logo.svg.png" 
            alt="MTN" 
            className="h-6 opacity-50"
          />
        </div>
      </div>
    </div>
  );
}
