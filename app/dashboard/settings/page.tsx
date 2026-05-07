import { UserProfile } from "@clerk/nextjs";

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold gradient-text text-white">Settings</h1>
      <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-1 overflow-hidden">
        <UserProfile 
          appearance={{
            elements: {
              card: "bg-transparent shadow-none border-none",
              navbar: "bg-transparent border-r border-white/10",
              headerTitle: "text-white",
              headerSubtitle: "text-muted-foreground",
              profileSectionTitleText: "text-white",
              userPreviewMainIdentifier: "text-white",
              userPreviewSecondaryIdentifier: "text-muted-foreground",
              formFieldLabel: "text-white",
              formFieldInput: "bg-white/5 border-white/10 text-white",
              breadcrumbsItem: "text-muted-foreground",
              breadcrumbsItemCurrent: "text-white",
            }
          }}
        />
      </div>
    </div>
  );
}
