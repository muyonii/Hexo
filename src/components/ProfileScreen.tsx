import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { User } from "@supabase/supabase-js";
import { LogOut, User as UserIcon, Mail, Shield, Calendar } from "lucide-react";
import { motion } from "motion/react";

export function ProfileScreen() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => setUser(user));
  }, []);

  if (!user) return null;

  return (
    <div className="w-full flex-grow flex flex-col items-center p-6 md:p-10">
      <div className="w-full max-w-3xl">
        <h1 className="text-3xl font-bold dark:text-white text-slate-900 mb-8 tracking-tight">
          Your Profile
        </h1>

        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-8 md:p-10 rounded-3xl relative overflow-hidden mb-6"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
            <div className="w-24 h-24 rounded-full bg-purple-100 dark:bg-purple-900/30 border-4 border-white dark:border-zinc-800 shadow-xl flex items-center justify-center flex-shrink-0">
              <UserIcon size={40} className="text-purple-600 dark:text-purple-400" />
            </div>
            
            <div className="flex-grow space-y-4">
              <div>
                <h2 className="text-2xl font-bold dark:text-white text-slate-900">
                  Account Details
                </h2>
                <div className="h-px bg-black/10 dark:bg-white/10 mt-4 mb-4" />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 dark:text-white/50 text-black/50 text-xs font-bold uppercase tracking-wider">
                    <Mail size={14} />
                    Email Address
                  </div>
                  <div className="font-medium dark:text-white text-slate-900">
                    {user.email}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 dark:text-white/50 text-black/50 text-xs font-bold uppercase tracking-wider">
                    <Calendar size={14} />
                    Joined On
                  </div>
                  <div className="font-medium dark:text-white text-slate-900">
                    {new Date(user.created_at).toLocaleDateString()}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 dark:text-white/50 text-black/50 text-xs font-bold uppercase tracking-wider">
                    <Shield size={14} />
                    Auth Provider
                  </div>
                  <div className="font-medium dark:text-white text-slate-900 capitalize">
                    {user.app_metadata.provider || "Email"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-panel p-6 rounded-2xl flex items-center justify-between"
        >
          <div>
            <h3 className="font-bold dark:text-white text-slate-900">Sign Out</h3>
            <p className="text-sm dark:text-white/60 text-slate-600">
              Log out of this device
            </p>
          </div>
          <button
            onClick={() => supabase.auth.signOut()}
            className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:bg-red-500/20 dark:hover:bg-red-500/30 dark:text-red-400 rounded-xl font-bold tracking-tight transition-colors flex items-center gap-2 text-sm"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </motion.div>
      </div>
    </div>
  );
}
