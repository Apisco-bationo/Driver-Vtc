import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { 
  Car, 
  CheckCircle2, 
  AlertTriangle,
  Disc,
  Cog,
  Gauge,
  Fuel,
  ChevronRight,
  Camera
} from "lucide-react";
import { cn } from "@/lib/utils";

const vehicleInfo = {
  model: "Toyota Corolla 2022",
  plate: "AB 1234 CI",
  owner: "M. Koné Ibrahim",
};

const checkItems = [
  { id: "body", label: "Carrosserie", icon: Car, status: "ok" },
  { id: "tires", label: "Pneus", icon: Disc, status: "ok" },
  { id: "engine", label: "Moteur", icon: Cog, status: "warning" },
  { id: "brakes", label: "Freins", icon: Gauge, status: "ok" },
  { id: "fuel", label: "Carburant", icon: Fuel, status: "ok" },
];

const incidents = [
  { id: 1, date: "8 Jan 2025", type: "Moteur", description: "Bruit anormal au démarrage", status: "pending" },
  { id: 2, date: "3 Jan 2025", type: "Pneu", description: "Crevaison pneu arrière gauche", status: "resolved" },
];

export default function VehicleScreen() {
  const [todayCheck, setTodayCheck] = useState(false);
  const [checkStatus, setCheckStatus] = useState<Record<string, string>>({});

  const handleCheck = (id: string, status: string) => {
    setCheckStatus(prev => ({ ...prev, [id]: status }));
  };

  const allChecked = Object.keys(checkStatus).length === checkItems.length;

  return (
    <AppLayout>
      <div className="px-4 py-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Véhicule</h1>
          <p className="text-muted-foreground">État et suivi du véhicule</p>
        </div>

        {/* Vehicle Card */}
        <div className="bg-card rounded-2xl p-5 border border-border shadow-card">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-primary/20 flex items-center justify-center">
              <Car className="h-8 w-8 text-primary" />
            </div>
            <div>
              <p className="font-bold text-foreground text-lg">{vehicleInfo.model}</p>
              <p className="text-muted-foreground">{vehicleInfo.plate}</p>
              <p className="text-sm text-muted-foreground mt-1">Propriétaire: {vehicleInfo.owner}</p>
            </div>
          </div>
        </div>

        {/* Daily Check */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Check quotidien</h2>
            {todayCheck && (
              <span className="text-xs px-2 py-1 rounded-full bg-success/20 text-success">
                ✓ Effectué
              </span>
            )}
          </div>

          <div className="space-y-2">
            {checkItems.map((item) => {
              const Icon = item.icon;
              const currentStatus = checkStatus[item.id] || item.status;
              const isChecked = checkStatus[item.id];

              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between bg-card rounded-xl p-4 border border-border"
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center",
                      currentStatus === "ok" ? "bg-success/20" : "bg-warning/20"
                    )}>
                      <Icon className={cn(
                        "h-5 w-5",
                        currentStatus === "ok" ? "text-success" : "text-warning"
                      )} />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{item.label}</p>
                      <p className={cn(
                        "text-sm",
                        currentStatus === "ok" ? "text-success" : "text-warning"
                      )}>
                        {currentStatus === "ok" ? "OK" : "À vérifier"}
                      </p>
                    </div>
                  </div>

                  {!todayCheck && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleCheck(item.id, "ok")}
                        className={cn(
                          "p-2 rounded-lg transition-colors",
                          isChecked === "ok" ? "bg-success text-success-foreground" : "bg-secondary text-muted-foreground hover:text-success"
                        )}
                      >
                        <CheckCircle2 className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => handleCheck(item.id, "warning")}
                        className={cn(
                          "p-2 rounded-lg transition-colors",
                          isChecked === "warning" ? "bg-warning text-warning-foreground" : "bg-secondary text-muted-foreground hover:text-warning"
                        )}
                      >
                        <AlertTriangle className="h-5 w-5" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {!todayCheck && (
            <Button
              onClick={() => setTodayCheck(true)}
              disabled={!allChecked}
              className="w-full h-12 gradient-primary text-primary-foreground font-semibold rounded-xl"
            >
              <CheckCircle2 className="mr-2 h-5 w-5" />
              Valider le check
            </Button>
          )}
        </div>

        {/* Report Incident */}
        <Button
          variant="outline"
          className="w-full h-12 rounded-xl border-warning text-warning hover:bg-warning/10"
        >
          <Camera className="mr-2 h-5 w-5" />
          Signaler un incident
        </Button>

        {/* Incidents History */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">Historique incidents</h2>
          <div className="space-y-2">
            {incidents.map((incident) => (
              <button
                key={incident.id}
                className="w-full flex items-center justify-between bg-card rounded-xl p-4 border border-border hover:bg-secondary/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center",
                    incident.status === "resolved" ? "bg-success/20" : "bg-warning/20"
                  )}>
                    {incident.status === "resolved" ? (
                      <CheckCircle2 className="h-5 w-5 text-success" />
                    ) : (
                      <AlertTriangle className="h-5 w-5 text-warning" />
                    )}
                  </div>
                  <div className="text-left">
                    <p className="font-medium text-foreground">{incident.type}</p>
                    <p className="text-sm text-muted-foreground">{incident.date}</p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
