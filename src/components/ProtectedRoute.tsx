import { useAuth } from "@/contexts/AuthContext";
import { Navigate } from "react-router-dom";
import { Leaf } from "lucide-react";
import { motion } from "framer-motion";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="gradient-primary rounded-2xl p-4 shadow-glow"
        >
          <Leaf className="h-8 w-8 text-primary-foreground" />
        </motion.div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
