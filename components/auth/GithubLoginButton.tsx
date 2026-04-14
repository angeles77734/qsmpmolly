"use client";

import { Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase/client";

export function GithubLoginButton() {
  const handleGithubLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'github',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      console.error('Error logging in with GitHub:', error.message);
    }
  };

  return (
    <Button
      variant="outline"
      onClick={handleGithubLogin}
      className="w-full flex items-center justify-center gap-3 bg-white dark:bg-[#1a3833] border-gray-100 dark:border-[#006655]/30 rounded-lg h-12 text-[#19322F] dark:text-white font-medium transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
    >
      <Github className="w-5 h-5" />
      <span>Iniciar sesión con GitHub</span>
    </Button>
  );
}
