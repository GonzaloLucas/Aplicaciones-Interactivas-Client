export function getUserName(user) {
  return (
    [user.firstName, user.lastName].filter(Boolean).join(" ").trim() ||
    user.email
  );
}

export function getUserInitials(user) {
  if (user.firstName || user.lastName) {
    return `${user.firstName?.trim().charAt(0) || ""}${
      user.lastName?.trim().charAt(0) || ""
    }`.toUpperCase();
  }
  return user.email.slice(0, 2).toUpperCase();
}
