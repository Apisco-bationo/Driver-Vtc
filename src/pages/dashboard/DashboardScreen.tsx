import { AppLayout } from "@/components/layout/AppLayout";
import { StatCard } from "@/components/ui/stat-card";
import { ProgressRing } from "@/components/ui/progress-ring";
import { 
  Wallet, 
  Send, 
  Car, 
  Fuel, 
  TrendingUp, 
  Star,
  AlertTriangle,
  CheckCircle2,
  Bell
} from "lucide-react";

// Mock data
const driverData = {
  name: "Kouamé Jean",
  dailyEarnings: 45000,
  amountToPay: 15000,
  remainingBalance: 30000,
  dailyGoal: 60000,
  ridesCount: 12,
  fuelEstimate: 8500,
  vehicleStatus: "ok" as const,
  points: 850,
  badge: "Or"
};

const progress = Math.round((driverData.dailyEarnings / driverData.dailyGoal) * 100);

const recentActivities = [
  { id: 1, type: "ride", amount: 3500, time: "Il y a 15 min" },
  { id: 2, type: "ride", amount: 5000, time: "Il y a 1h" },
  { id: 3, type: "payment", amount: -15000, time: "Il y a 3h" },
];

export default function DashboardScreen() {
  return (
    <AppLayout>
      <div className="px-4 py-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-muted-foreground text-sm">Bonjour 👋</p>
            <h1 className="text-xl font-bold text-foreground">{driverData.name}</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-accent/20 text-accent">
              <Star className="h-4 w-4 fill-current" />
              <span className="text-sm font-semibold">{driverData.points}</span>
            </div>
            <button className="relative w-10 h-10 rounded-full bg-card flex items-center justify-center">
              <Bell className="h-5 w-5 text-foreground" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
            </button>
          </div>
        </div>

        {/* Main Earnings Card */}
        <div className="gradient-primary rounded-2xl p-5 shadow-glow animate-scale-in">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-primary-foreground/70 text-sm mb-1">Gains du jour</p>
              <p className="text-3xl font-bold text-primary-foreground">
                {driverData.dailyEarnings.toLocaleString()} <span className="text-lg">FCFA</span>
              </p>
              <div className="flex items-center gap-2 mt-2">
                <TrendingUp className="h-4 w-4 text-primary-foreground/70" />
                <span className="text-sm text-primary-foreground/70">
                  +{driverData.ridesCount} courses aujourd'hui
                </span>
              </div>
            </div>
            <ProgressRing progress={progress} size={80} strokeWidth={6}>
              <div className="text-center">
                <span className="text-lg font-bold text-primary-foreground">{progress}%</span>
              </div>
            </ProgressRing>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <StatCard
            title="À verser au boss"
            value={`${driverData.amountToPay.toLocaleString()}`}
            subtitle="FCFA • Aujourd'hui"
            icon={Send}
            variant="warning"
          />
          <StatCard
            title="Solde chauffeur"
            value={`${driverData.remainingBalance.toLocaleString()}`}
            subtitle="FCFA • Net"
            icon={Wallet}
            variant="success"
          />
          <StatCard
            title="Courses"
            value={driverData.ridesCount.toString()}
            subtitle="Aujourd'hui"
            icon={Car}
          />
          <StatCard
            title="Carburant"
            value={`~${driverData.fuelEstimate.toLocaleString()}`}
            subtitle="FCFA estimé"
            icon={Fuel}
          />
        </div>

        {/* Vehicle Status */}
        <div className="bg-card rounded-xl p-4 border border-border shadow-card">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                driverData.vehicleStatus === "ok" 
                  ? "bg-success/20" 
                  : "bg-warning/20"
              }`}>
                {driverData.vehicleStatus === "ok" ? (
                  <CheckCircle2 className="h-5 w-5 text-success" />
                ) : (
                  <AlertTriangle className="h-5 w-5 text-warning" />
                )}
              </div>
              <div>
                <p className="font-medium text-foreground">État du véhicule</p>
                <p className={`text-sm ${
                  driverData.vehicleStatus === "ok" 
                    ? "text-success" 
                    : "text-warning"
                }`}>
                  {driverData.vehicleStatus === "ok" ? "Tout est OK" : "Vérification requise"}
                </p>
              </div>
            </div>
            <button className="text-sm text-primary font-medium">
              Détails
            </button>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">Activité récente</h2>
          <div className="space-y-2">
            {recentActivities.map((activity) => (
              <div 
                key={activity.id}
                className="flex items-center justify-between bg-card rounded-xl p-4 border border-border"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    activity.type === "ride" ? "bg-success/20" : "bg-warning/20"
                  }`}>
                    {activity.type === "ride" ? (
                      <Car className="h-5 w-5 text-success" />
                    ) : (
                      <Send className="h-5 w-5 text-warning" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      {activity.type === "ride" ? "Course terminée" : "Versement"}
                    </p>
                    <p className="text-sm text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
                <p className={`font-semibold ${
                  activity.amount > 0 ? "text-success" : "text-warning"
                }`}>
                  {activity.amount > 0 ? "+" : ""}{activity.amount.toLocaleString()} F
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Vestements section removed */}

        {/* Quick Tip */}
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-4 border border-primary/20">
          <p className="text-sm text-muted-foreground mb-1">💡 Conseil du jour</p>
          <p className="text-foreground font-medium">
            Les heures 6h-9h et 17h-21h sont les plus rentables. Maximisez vos gains !
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
