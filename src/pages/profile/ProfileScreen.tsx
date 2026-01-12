import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { 
  User,
  Phone,
  FileText,
  Car,
  Star,
  Award,
  ChevronRight,
  LogOut,
  Camera,
  History,
  Settings,
  HelpCircle
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";

const driverProfile = {
  name: "Kouamé Jean",
  phone: "+225 07 58 42 31 90",
  photo: null,
  contractType: "Journalier",
  dailyPayment: 15000,
  vehicle: "Toyota Corolla 2022",
  plate: "AB 1234 CI",
  points: 850,
  badge: "Or",
  memberSince: "Mars 2024",
};

const badges = [
  { name: "Bronze", minPoints: 0, color: "bg-amber-700" },
  { name: "Argent", minPoints: 500, color: "bg-gray-400" },
  { name: "Or", minPoints: 750, color: "bg-yellow-500" },
  { name: "Platine", minPoints: 1000, color: "bg-cyan-300" },
];

const menuItems = [
  { icon: History, label: "Historique des activités", path: "/history" },
  { icon: Settings, label: "Paramètres", path: "/settings" },
  { icon: HelpCircle, label: "Aide & Support", path: "/help" },
];

export default function ProfileScreen() {
  const navigate = useNavigate();
  const currentBadge = badges.find(b => b.name === driverProfile.badge);
  const nextBadge = badges[badges.findIndex(b => b.name === driverProfile.badge) + 1];
  const progressToNext = nextBadge 
    ? ((driverProfile.points - (currentBadge?.minPoints || 0)) / (nextBadge.minPoints - (currentBadge?.minPoints || 0))) * 100
    : 100;

  return (
    <AppLayout>
      <div className="px-4 py-6 space-y-6">
        {/* Profile Header */}
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-4">
            <div className="w-24 h-24 rounded-full bg-card border-2 border-primary flex items-center justify-center overflow-hidden">
              {driverProfile.photo ? (
                <img src={driverProfile.photo} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <User className="w-10 h-10 text-muted-foreground" />
              )}
            </div>
            <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full gradient-primary flex items-center justify-center shadow-lg">
              <Camera className="w-4 h-4 text-primary-foreground" />
            </button>
          </div>
          
          <h1 className="text-xl font-bold text-foreground">{driverProfile.name}</h1>
          <p className="text-muted-foreground text-sm">{driverProfile.phone}</p>
          
          {/* Badge */}
          <div className="flex items-center gap-2 mt-3">
            <div className={cn("px-3 py-1 rounded-full flex items-center gap-1", currentBadge?.color)}>
              <Award className="w-4 h-4 text-primary-foreground" />
              <span className="text-sm font-semibold text-primary-foreground">
                Chauffeur {driverProfile.badge}
              </span>
            </div>
          </div>
        </div>

        {/* Points Card */}
        <div className="bg-card rounded-xl p-4 border border-border">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 text-accent fill-accent" />
              <span className="font-semibold text-foreground">{driverProfile.points} points</span>
            </div>
            {nextBadge && (
              <span className="text-sm text-muted-foreground">
                {nextBadge.minPoints - driverProfile.points} pts pour {nextBadge.name}
              </span>
            )}
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full gradient-primary rounded-full transition-all duration-500"
              style={{ width: `${Math.min(progressToNext, 100)}%` }}
            />
          </div>
        </div>

        {/* Info Cards */}
        <div className="space-y-3">
          <div className="bg-card rounded-xl p-4 border border-border">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Type de contrat</p>
                <p className="font-medium text-foreground">{driverProfile.contractType}</p>
              </div>
            </div>
            <div className="pt-3 border-t border-border">
              <p className="text-sm text-muted-foreground">Montant journalier à verser</p>
              <p className="text-xl font-bold text-warning">
                {driverProfile.dailyPayment.toLocaleString()} FCFA
              </p>
            </div>
          </div>

          <div className="bg-card rounded-xl p-4 border border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <Car className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium text-foreground">{driverProfile.vehicle}</p>
                <p className="text-sm text-muted-foreground">{driverProfile.plate}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Menu */}
        <div className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="w-full flex items-center justify-between bg-card rounded-xl p-4 border border-border hover:bg-secondary/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                  <item.icon className="h-5 w-5 text-muted-foreground" />
                </div>
                <span className="font-medium text-foreground">{item.label}</span>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </button>
          ))}
        </div>

        {/* Logout */}
        <Button
          variant="outline"
          onClick={() => navigate("/")}
          className="w-full h-12 rounded-xl border-destructive text-destructive hover:bg-destructive/10"
        >
          <LogOut className="mr-2 h-5 w-5" />
          Déconnexion
        </Button>

        {/* Member Since */}
        <p className="text-center text-sm text-muted-foreground">
          Membre depuis {driverProfile.memberSince}
        </p>
      </div>
    </AppLayout>
  );
}
