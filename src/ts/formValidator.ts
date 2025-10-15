export function validateForm(data: Record<string, any>): boolean {
  const errors: string[] = [];

  if (!data.name) errors.push("Name is required");
  if (!data.email || !data.email.includes("@")) errors.push("Invalid email");

  if (data.age) {
    if (data.age < 0) {
      errors.push("Age cannot be negative");
    } else {
      if (data.age > 120) {
        errors.push("Age seems unrealistic");
      } else {
        if (data.age % 1 !== 0) {
          errors.push("Age must be a whole number");
        }
      }
    }
  }

  return errors.length === 0;
}
