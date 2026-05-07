import { UserButton } from "@clerk/nextjs";
import { currentUser } from "@clerk/nextjs/server";

import { Header } from "@/components/sections/header";
import { Footer } from "@/components/sections/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Video, Zap, Clock, TrendingUp } from "lucide-react";

export default async function DashboardPage() {
  const user = await currentUser();

  return (
    <>
      <Header />
      <main className="flex-1 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold gradient-text">Welcome back, {user?.firstName || "Creator"}!</h1>
              <p className="text-muted-foreground mt-1 text-sm">Manage your video projects and AI clips.</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground hidden md:inline-block">Account Settings</span>
              <UserButton afterSignOutUrl="/" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card className="glass-card border-white/10">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Videos Processed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">12</span>
                  <Video className="w-4 h-4 text-violet-400" />
                </div>
              </CardContent>
            </Card>
            <Card className="glass-card border-white/10">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Clips Generated</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">84</span>
                  <Zap className="w-4 h-4 text-cyan-400" />
                </div>
              </CardContent>
            </Card>
            <Card className="glass-card border-white/10">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Time Saved</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">42h</span>
                  <Clock className="w-4 h-4 text-pink-400" />
                </div>
              </CardContent>
            </Card>
            <Card className="glass-card border-white/10">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Viral Score Avg</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">92%</span>
                  <TrendingUp className="w-4 h-4 text-amber-400" />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="glass-card border border-violet-500/20 rounded-2xl p-12 text-center">
            <div className="w-16 h-16 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mx-auto mb-6">
              <Video className="w-8 h-8 text-violet-400" />
            </div>
            <h2 className="text-2xl font-bold mb-2">No active projects</h2>
            <p className="text-muted-foreground mb-8 max-w-sm mx-auto">Upload your first long-form video to start generating viral short clips.</p>
            <button className="bg-violet-600 hover:bg-violet-500 text-white rounded-xl h-12 px-8 font-semibold transition-all duration-300 hover:shadow-[0_0_24px_rgba(124,58,237,0.4)]">
              Upload Video
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
