import React, { useState } from "react";
import { useProfile, useUpdateProfile, useDeleteProfile } from "../hooks/useUsers";

export default function Settings() {
  const userId = localStorage.getItem("user_id");
  const { data: profile, isLoading } = useProfile(userId);
  const updateProfileMutation = useUpdateProfile();
  const deleteProfileMutation = useDeleteProfile();

  const defaultFirstName = profile?.fullName ? profile.fullName.split(" ")[0] : "";
  const defaultLastName = profile?.fullName ? profile.fullName.split(" ").slice(1).join(" ") : "";

  const [userFirstName, setFirstName] = useState<string | null>(null);
  const [userLastName, setLastName] = useState<string | null>(null);

  const firstName = userFirstName !== null ? userFirstName : defaultFirstName;
  const lastName = userLastName !== null ? userLastName : defaultLastName;

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleUpdateProfile = () => {
    if (!userId) return;
    updateProfileMutation.mutate(
      { id: userId, data: { fullName: `${firstName} ${lastName}`.trim() } },
      {
        onSuccess: () => {
          setSuccessMsg("Profile updated successfully.");
          setTimeout(() => setSuccessMsg(""), 3000);
        }
      }
    );
  };

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError("");
    setSuccessMsg("");

    if (!newPassword || newPassword !== confirmPassword) {
      setPasswordError("Passwords do not match.");
      return;
    }
    
    if (!userId) return;
    
    updateProfileMutation.mutate(
      { id: userId, data: { password: newPassword } },
      {
        onSuccess: () => {
          setSuccessMsg("Password updated successfully.");
          setNewPassword("");
          setConfirmPassword("");
          setTimeout(() => setSuccessMsg(""), 3000);
        }
      }
    );
  };

  const handleDeleteAccount = () => {
    if (confirm("Are you sure you want to permanently delete your account? This cannot be undone.")) {
      if (userId) deleteProfileMutation.mutate(userId);
    }
  };

  if (isLoading) {
    return (
      <div className="pt-8 px-8 pb-12 max-w-5xl mx-auto font-body w-full flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="pt-8 px-4 md:px-8 pb-12 max-w-5xl mx-auto font-body w-full">
      <div className="mb-10 flex justify-between items-end">
        <div>
          <h2 className="font-headline text-[2.75rem] leading-tight font-bold tracking-tight text-on-surface">
            Profile & Settings
          </h2>
          <p className="font-body text-on-surface-variant mt-2 max-w-2xl text-base">
            Manage your personal information, security preferences, and platform
            access levels.
          </p>
        </div>
      </div>

      {successMsg && (
        <div className="mb-6 p-4 bg-primary-container text-on-primary-container rounded-xl border border-primary/20 text-sm font-medium">
          {successMsg}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-8 space-y-8">
          {/* Profile Section */}
          <section className="bg-surface-container-lowest rounded-xl p-8 shadow-[0_8px_30px_rgba(11,28,48,0.04)]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-headline text-[1.375rem] font-semibold text-on-surface">
                Personal Information
              </h3>
              <button 
                onClick={handleUpdateProfile}
                disabled={updateProfileMutation.isPending}
                className="text-sm font-medium text-primary hover:text-primary-container transition-colors disabled:opacity-50"
              >
                {updateProfileMutation.isPending ? "Saving..." : "Save Changes"}
              </button>
            </div>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-label text-xs font-medium text-on-surface-variant mb-2">
                    First Name
                  </label>
                  <input
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full bg-surface-container-lowest border border-outline-variant/30 text-on-surface font-body text-sm rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>
                <div>
                  <label className="block font-label text-xs font-medium text-on-surface-variant mb-2">
                    Last Name
                  </label>
                  <input
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full bg-surface-container-lowest border border-outline-variant/30 text-on-surface font-body text-sm rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block font-label text-xs font-medium text-on-surface-variant mb-2">
                  Email Address
                </label>
                <div className="flex items-center gap-3">
                  <div className="bg-surface-container-low px-4 py-3 rounded-lg text-on-surface/70 font-body text-sm w-full select-none flex items-center justify-between border border-transparent">
                    {profile?.email}
                    <span className="material-symbols-outlined text-primary text-sm">
                      lock
                    </span>
                  </div>
                </div>
                <p className="font-body text-xs text-on-surface-variant mt-2">
                  Email changes require support verification for security.
                </p>
              </div>
            </div>
          </section>

          {/* Password Update Section */}
          <section className="bg-surface-container-lowest rounded-xl p-8 shadow-[0_8px_30px_rgba(11,28,48,0.04)]">
            <h3 className="font-headline text-[1.375rem] font-semibold text-on-surface mb-6">
              Security & Authentication
            </h3>
            <form className="space-y-6" onSubmit={handleUpdatePassword}>
              {passwordError && (
                <div className="text-error text-sm font-medium">{passwordError}</div>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    className="block font-label text-xs font-medium text-on-surface-variant mb-2"
                    htmlFor="new-password"
                  >
                    New Password
                  </label>
                  <input
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full bg-surface-container-lowest border border-outline-variant/30 text-on-surface font-body text-sm rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-outline"
                    id="new-password"
                    placeholder="Create new password"
                    type="password"
                    required
                  />
                </div>
                <div>
                  <label
                    className="block font-label text-xs font-medium text-on-surface-variant mb-2"
                    htmlFor="confirm-password"
                  >
                    Confirm New Password
                  </label>
                  <input
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full bg-surface-container-lowest border border-outline-variant/30 text-on-surface font-body text-sm rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-outline"
                    id="confirm-password"
                    placeholder="Confirm new password"
                    type="password"
                    required
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  disabled={updateProfileMutation.isPending}
                  className="bg-[linear-gradient(135deg,#4648d4_0%,#6063ee_100%)] text-on-primary font-medium py-2.5 px-6 rounded-md shadow-[0_4px_12px_rgba(70,72,212,0.15)] hover:opacity-95 transition-opacity active:scale-[0.98] font-body text-sm disabled:opacity-50"
                  type="submit"
                >
                  {updateProfileMutation.isPending ? "Updating..." : "Update Password"}
                </button>
              </div>
            </form>
          </section>

          {/* Danger Zone */}
          <section className="bg-error-container/10 border border-error-container/30 rounded-xl p-8 mb-8 lg:mb-0">
            <h3 className="font-headline text-[1.375rem] font-semibold text-error mb-2">
              Danger Zone
            </h3>
            <p className="font-body text-on-surface-variant text-sm mb-6 max-w-xl">
              Permanently remove your account and all associated data. This
              action is irreversible and will immediately terminate your active
              campaigns.
            </p>
            <button
              onClick={handleDeleteAccount}
              disabled={deleteProfileMutation.isPending}
              className="bg-surface-container-lowest text-error font-medium py-2.5 px-6 rounded-md border border-error/30 hover:bg-error-container/50 transition-colors font-body text-sm flex items-center gap-2 disabled:opacity-50"
              type="button"
            >
              <span className="material-symbols-outlined text-sm">
                delete_forever
              </span>
              {deleteProfileMutation.isPending ? "Deleting..." : "Delete Account"}
            </button>
          </section>
        </div>

        {/* Side Information Column */}
        <div className="lg:col-span-4 space-y-6">
          {/* Status Card */}
          <div className="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/5 shadow-[0_8px_30px_rgba(11,28,48,0.04)]">
            <div className="flex items-center gap-3 mb-4">
              <span className="material-symbols-outlined text-primary bg-primary-fixed p-2 rounded-full">
                verified_user
              </span>
              <h4 className="font-headline text-base font-semibold text-on-surface">
                Account Status
              </h4>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="font-label text-sm text-on-surface-variant">
                  Plan
                </span>
                <span className="font-label text-xs font-semibold text-primary bg-primary-fixed px-2 py-1 rounded">
                  PRO
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-label text-sm text-on-surface-variant">
                  Member Since
                </span>
                <span className="font-label text-sm text-on-surface">
                  {profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString(undefined, { month: 'short', year: 'numeric' }) : "Loading..."}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-label text-sm text-on-surface-variant">
                  Organization ID
                </span>
                <span className="text-xs font-mono text-on-surface bg-surface-container-high px-2 py-1 rounded truncate max-w-[120px]" title={profile?.organizationId}>
                  {profile?.organizationId?.split('-')[0] || "---"}...
                </span>
              </div>
            </div>
          </div>

          {/* Guidance Note */}
          <div className="bg-surface-container-low rounded-xl p-6">
            <h4 className="font-headline text-sm font-semibold text-on-surface mb-2">
              Need Assistance?
            </h4>
            <p className="font-body text-xs text-on-surface-variant leading-relaxed mb-4">
              If you are experiencing issues updating your profile or need to
              transfer account ownership, our concierge team is available.
            </p>
            <button className="font-label text-sm text-primary hover:text-primary-container transition-colors inline-flex items-center gap-1 font-medium">
              Contact Support
              <span className="material-symbols-outlined text-xs">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
