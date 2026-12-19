/**
 * Transformics: who may create client workspaces from the workspace switcher.
 *
 * Only on installs without billing (self-hosted), and only for platform
 * super admins or the emails listed in WORKSPACE_ADMIN_EMAILS
 * (comma-separated), so client users cannot create workspaces.
 */
export const canCreateWorkspaces = (user: {
  email?: string | null;
  isSuperAdmin?: boolean | null;
}) => {
  if (process.env.STRIPE_PUBLISHABLE_KEY) {
    return false;
  }
  if (user?.isSuperAdmin) {
    return true;
  }
  const allowed = (process.env.WORKSPACE_ADMIN_EMAILS || '')
    .split(',')
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
  return !!user?.email && allowed.includes(user.email.toLowerCase());
};
