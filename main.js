function isPalindrome(s) {
  s = s.replace(/\s+/g, "").toLowerCase();

  if (s.length <= 1) return true;

  if (s[0] !== s[s.length - 1]) return false;

  return isPalindrome(s.slice(1, -1));
}

document.writeln(isPalindrome("rotor"));
document.writeln(isPalindrome("redder"));
document.writeln(isPalindrome("motor"));
document.writeln(isPalindrome("A man a plan a canal Panama"));
