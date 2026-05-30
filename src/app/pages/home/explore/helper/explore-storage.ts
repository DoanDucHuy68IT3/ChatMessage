export class ExploreStorage {
  static getUser(): any {
  const userString = localStorage.getItem('user');
  if (!userString) {
    return null;
  }
  const userObject = JSON.parse(userString);
  return userObject;
}
  static set(key: string, value: any): void {
    localStorage.setItem(key, JSON.stringify(value));
  }
  static get(key: string): any {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : null;
  }
}