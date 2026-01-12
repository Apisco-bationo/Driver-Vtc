import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { 
  Send, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  ChevronRight,
  Check,
  Smartphone
} from "lucide-react";
import { cn } from "@/lib/utils";

const paymentMethods = [
  { 
    id: "orange", 
    name: "Orange Money", 
    color: "#FF6600",
    gradient: "from-orange-500/20 to-orange-600/5",
    border: "border-orange-500/50",
    selectedBorder: "border-orange-500",
    hoverBorder: "hover:border-orange-400"
  },
  { 
    id: "mtn", 
    name: "MTN MoMo", 
    color: "#FFCC00",
    gradient: "from-yellow-500/20 to-yellow-600/5",
    border: "border-yellow-500/50",
    selectedBorder: "border-yellow-500",
    hoverBorder: "hover:border-yellow-400"
  },
  { 
    id: "wave", 
    name: "Wave", 
    color: "#1DC3C3",
    gradient: "from-cyan-500/20 to-cyan-600/5",
    border: "border-cyan-500/50",
    selectedBorder: "border-cyan-500",
    hoverBorder: "hover:border-cyan-400"
  },
];

const paymentHistory = [
  { id: 1, date: "10 Jan 2025", amount: 15000, status: "paid", method: "Orange Money", ref: "OM123456" },
  { id: 2, date: "9 Jan 2025", amount: 15000, status: "paid", method: "MTN MoMo", ref: "MTN789012" },
  { id: 3, date: "8 Jan 2025", amount: 15000, status: "pending", method: "Wave", ref: "WV345678" },
  { id: 4, date: "7 Jan 2025", amount: 15000, status: "late", method: "Orange Money", ref: "OM901234" },
  { id: 5, date: "6 Jan 2025", amount: 15000, status: "paid", method: "MTN MoMo", ref: "MTN567890" },
];

const statusConfig = {
  paid: { label: "Payé", icon: CheckCircle2, color: "text-success bg-success/20" },
  pending: { label: "En attente", icon: Clock, color: "text-warning bg-warning/20" },
  late: { label: "Retard", icon: AlertCircle, color: "text-destructive bg-destructive/20" },
};

const getLogoIcon = (id: string) => {
  switch (id) {
    case "orange": return "/assets/logos/orange.svg";
    case "mtn": return "/assets/logos/mtn.svg";
    case "wave": return "/assets/logos/wave.svg";
    default: return null;
  }
};

export default function PaymentsScreen() {
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [amount, setAmount] = useState("15000");

  const todayAmount = 15000;
  const paidToday = false;

  return (
    <AppLayout>
      <div className="px-4 py-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Versements</h1>
          <p className="text-muted-foreground">Gérez vos paiements au propriétaire</p>
        </div>

        {/* Today's Payment Card */}
        <div className={cn(
          "rounded-2xl p-5 border shadow-card",
          paidToday ? "bg-success/10 border-success/30" : "bg-warning/10 border-warning/30"
        )}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground">Versement du jour</p>
              <p className="text-3xl font-bold text-foreground mt-1">
                {todayAmount.toLocaleString()} <span className="text-lg">FCFA</span>
              </p>
            </div>
            <div className={cn(
              "px-3 py-1.5 rounded-full text-sm font-medium",
              paidToday ? "bg-success/20 text-success" : "bg-warning/20 text-warning"
            )}>
              {paidToday ? "✓ Payé" : "À payer"}
            </div>
          </div>

          {!paidToday && (
            <Button 
              onClick={() => setShowPaymentModal(true)}
              className="w-full h-12 gradient-primary text-primary-foreground font-semibold rounded-xl shadow-glow"
            >
              <Send className="mr-2 h-5 w-5" />
              Effectuer le versement
            </Button>
          )}
        </div>

        {/* Payment Modal */}
        {showPaymentModal && (
          <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-end">
            <div className="w-full bg-card rounded-t-3xl p-6 pb-10 animate-slide-up max-w-lg mx-auto">
              <div className="w-12 h-1 bg-muted rounded-full mx-auto mb-6" />
              
              <h2 className="text-xl font-bold text-foreground mb-2">Choisir le mode de paiement</h2>
              <p className="text-sm text-muted-foreground mb-6">Sélectionnez votre méthode de paiement préférée</p>
              
              {/* Payment Method Cards */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                {paymentMethods.map((method) => {
                  const isSelected = selectedMethod === method.id;
                  const logoSrc = getLogoIcon(method.id);
                  
                  return (
                    <button
                      key={method.id}
                      onClick={() => setSelectedMethod(method.id)}
                      className={cn(
                        "relative p-4 rounded-2xl border-2 transition-all duration-300",
                        "hover:scale-[1.02] hover:shadow-lg",
                        isSelected 
                          ? method.selectedBorder 
                          : method.border,
                        method.hoverBorder,
                        isSelected ? "bg-gradient-to-br " + method.gradient : "bg-secondary",
                        // Darker overlay for unselected cards to make selection stand out
                        !isSelected && "opacity-60"
                      )}
                    >
                      {/* Selection Badge */}
                      <div className={cn(
                        "absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300",
                        isSelected 
                          ? "bg-primary text-primary-foreground scale-100 opacity-100" 
                          : "scale-0 opacity-0"
                      )}>
                        <Check className="h-3.5 w-3.5" />
                      </div>
                      
                      {/* Logo Container */}
                      <div 
                        className="w-14 h-14 rounded-xl flex items-center justify-center mb-3 mx-auto transition-transform duration-300"
                        style={{ 
                          backgroundColor: method.color + "15",
                          transform: isSelected ? "scale(1.1)" : "scale(1)"
                        }}
                      >
                        {logoSrc ? (
                          <img 
                            src={logoSrc} 
                            alt={method.name}
                            className="w-10 h-10 object-contain"
                          />
                        ) : (
                          <div 
                            className="w-10 h-10 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: method.color + "20" }}
                          >
                            <Smartphone 
                              className="w-5 h-5" 
                              style={{ color: method.color }} 
                            />
                          </div>
                        )}
                      </div>
                      
                      {/* Method Name */}
                      <p className={cn(
                        "font-semibold text-center text-sm transition-colors",
                        isSelected ? "text-foreground" : "text-muted-foreground"
                      )}>
                        {method.name}
                      </p>
                      
                      {/* Subtle gradient overlay for extra polish */}
                      {isSelected && (
                        <div 
                          className="absolute inset-0 rounded-2xl pointer-events-none"
                          style={{ 
                            background: `radial-gradient(circle at center, ${method.color}10 0%, transparent 70%)`,
                            opacity: 1
                          }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Amount Input */}
              <div className="space-y-2 mb-6">
                <label className="text-sm font-medium text-muted-foreground ml-1">Montant à payer</label>
                <div className="relative">
                  <input
                    type="text"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className={cn(
                      "w-full h-14 px-4 pr-16 bg-card border-2 border-border rounded-xl text-xl font-bold text-foreground text-center",
                      "focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary",
                      "transition-all duration-200 placeholder:text-muted-foreground/50"
                    )}
                    placeholder="0"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-muted-foreground">
                    FCFA
                  </span>
                </div>
                <p className="text-xs text-muted-foreground text-center">
                  Minimum: 1,000 FCFA
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  onClick={() => setShowPaymentModal(false)}
                  className="flex-1 h-12 rounded-xl border-2"
                >
                  Annuler
                </Button>
                <Button 
                  disabled={!selectedMethod}
                  onClick={() => {
                    setShowPaymentModal(false);
                    // Simulate payment
                  }}
                  className={cn(
                    "flex-1 h-12 rounded-xl font-semibold transition-all duration-300",
                    selectedMethod 
                      ? "gradient-primary text-primary-foreground shadow-glow" 
                      : "bg-secondary text-muted-foreground cursor-not-allowed"
                  )}
                >
                  Confirmer
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* History */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">Historique</h2>
          <div className="space-y-2">
            {paymentHistory.map((payment) => {
              const status = statusConfig[payment.status as keyof typeof statusConfig];
              const StatusIcon = status.icon;
              
              return (
                <button
                  key={payment.id}
                  className="w-full flex items-center justify-between bg-card rounded-xl p-4 border border-border hover:bg-secondary/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", status.color)}>
                      <StatusIcon className="h-5 w-5" />
                    </div>
                    <div className="text-left">
                      <p className="font-medium text-foreground">{payment.amount.toLocaleString()} FCFA</p>
                      <p className="text-sm text-muted-foreground">{payment.date} • {payment.method}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={cn("text-xs px-2 py-1 rounded-full", status.color)}>
                      {status.label}
                    </span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

