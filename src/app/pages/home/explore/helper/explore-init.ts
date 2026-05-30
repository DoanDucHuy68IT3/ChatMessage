export class ExploreInit {
  static initUserId(): number | null {
    const userStr = localStorage.getItem('user');
    if (!userStr) return null;
    const user = JSON.parse(userStr);
    return user?.id ? Number(user.id) : null;
  }
}