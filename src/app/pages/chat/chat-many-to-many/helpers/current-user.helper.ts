export function loadCurrentUser(): number | null {
  console.log(
    '%cLOAD CURRENT USER',
    'color:blue;font-weight:bold;'
  );
  const userStr = localStorage.getItem('user');
  console.log('USER STORAGE:', userStr);
  if (!userStr) {
    console.error('USER NOT FOUND');
    return null;
  }
  const user = JSON.parse(userStr);
  const currentUserId = user?.id ?? null;
  console.log(
    '%cCURRENT USER ID:',
    'color:green;font-weight:bold;',
    currentUserId
  );
  return currentUserId;
}