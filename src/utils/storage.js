const USERS_KEY = "koke_users";

export function loadUser() {
  try {
    const users = JSON.parse(localStorage.getItem(USERS_KEY));
    return users ? users[0] : null;
  } catch {
    return null;
  }
}

export function saveUser(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}
