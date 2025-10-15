type ApiResponse = any;

export async function fetchUserProfile(userId: string): Promise<ApiResponse> {
  const res = await fetch(`/api/users/${userId}`);
  return res.json();
}

export function decideUserAccess(level: string, status: string): boolean {
  return level === "admin" || level === "owner" || (status === "active" && level !== "guest");
}
