function checkPasswordComplexity(password) {
  let score = 0;

  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (!password)
    return { score: 0, label: "", color: "bg-gray-200", text: "text-gray-200" };
  if (score <= 2)
    return { score, label: "Weak", color: "bg-red-500", text: "text-red-500" };
  if (score === 3)
    return {
      score,
      label: "Fair",
      color: "bg-orange-500",
      text: "text-orange-500",
    };
  if (score === 4)
    return {
      score,
      label: "Good",
      color: "bg-yellow-500",
      text: "text-yellow-500",
    };

  return {
    score,
    label: "Strong",
    color: "bg-green-600",
    text: "text-green-600",
  };
}

export default checkPasswordComplexity;
