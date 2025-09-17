import { getUser } from "@/lib/auth-utils";
import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  IconUser,
  IconMail,
  IconCamera,
  IconDeviceFloppy,
  IconShield,
  IconAlertTriangle,
} from "@tabler/icons-react";

export default async function SettingsPage() {
  const user = await getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="container mx-auto max-w-6xl py-8 px-6">
      <div className="space-y-3 mb-10">
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account settings and preferences.
        </p>
      </div>

      <Separator className="mb-10" />

      <div className="space-y-20">
        {/* Profile Section */}
        <div className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <IconUser className="h-5 w-5" />
              Profile Information
            </h2>
            <p className="text-muted-foreground text-sm">
              Update your profile information and avatar.
            </p>
          </div>

          {/* Avatar Section */}
          <div className="flex items-center gap-6 py-6">
            <Avatar className="h-20 w-20 rounded-full">
              <AvatarImage src={user.image || ""} alt={user.name || "User"} className="rounded-full" />
              <AvatarFallback className="text-lg rounded-full">
                {user.name?.charAt(0)?.toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>
            <div className="space-y-3">
              <Button variant="outline" size="sm" className="flex items-center gap-2">
                <IconCamera className="h-4 w-4" />
                Change Avatar
              </Button>
              <p className="text-xs text-muted-foreground">
                JPG, GIF or PNG. 1MB max.
              </p>
            </div>
          </div>

          {/* Profile Form */}
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Label htmlFor="name" className="text-sm font-medium">Full Name</Label>
                <Input
                  id="name"
                  defaultValue={user.name || ""}
                  placeholder="Enter your full name"
                  className="h-10"
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="email" className="text-sm font-medium">Email Address</Label>
                <div className="relative">
                  <IconMail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    defaultValue={user.email || ""}
                    placeholder="Enter your email"
                    className="pl-10 h-10"
                    disabled
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Email cannot be changed. Contact support if needed.
                </p>
              </div>
            </div>

            <div className="flex justify-end pt-6">
              <Button className="flex items-center gap-2 h-10 px-6">
                <IconDeviceFloppy className="h-4 w-4" />
                Save Changes
              </Button>
            </div>
          </form>
        </div>

        {/* Account Security */}
        <div className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <IconShield className="h-5 w-5" />
              Account Security
            </h2>
            <p className="text-muted-foreground text-sm">
              Manage your password and security settings.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between p-6 border rounded-lg">
              <div className="space-y-1">
                <h4 className="font-medium">Password</h4>
                <p className="text-sm text-muted-foreground">
                  Update your account password
                </p>
              </div>
              <Button variant="outline" size="sm" className="h-10 px-4">
                Change Password
              </Button>
            </div>

            <div className="flex items-center justify-between p-6 border rounded-lg">
              <div className="space-y-1">
                <h4 className="font-medium">Two-Factor Authentication</h4>
                <p className="text-sm text-muted-foreground">
                  Add an extra layer of security to your account
                </p>
              </div>
              <Button variant="outline" size="sm" className="h-10 px-4">
                Enable 2FA
              </Button>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-xl font-semibold flex items-center gap-2 text-destructive">
              <IconAlertTriangle className="h-5 w-5" />
              Danger Zone
            </h2>
            <p className="text-muted-foreground text-sm">
              Irreversible and destructive actions.
            </p>
          </div>

          <div className="flex items-center justify-between p-6 border border-destructive rounded-lg bg-destructive/5">
            <div className="space-y-1">
              <h4 className="font-medium text-destructive">Delete Account</h4>
              <p className="text-sm text-muted-foreground">
                Permanently delete your account and all associated data.
              </p>
            </div>
            <Button variant="destructive" size="sm" className="h-10 px-4">
              Delete Account
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}