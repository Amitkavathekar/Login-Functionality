export interface User {
  email: string;
  password: string;
}

// GET users from localstorage
export const getUsers = (): User[] => {
  const users = localStorage.getItem("users");
  return users ? JSON.parse(users) : [];
};

// SAVE users in  localstorage
export const setUsers = (users: User[]) => {
  localStorage.setItem("users", JSON.stringify(users));
};

// SET logged in user
export const setCurrentUser = (user: User) => {
  localStorage.setItem("currentUser", JSON.stringify(user));
};

// GET logged in user
export const getCurrentUser = (): User | null => {
  const user = localStorage.getItem("currentUser");
  return user ? JSON.parse(user) : null;
};

// LOGOUT from localstorage
export const logout = () => {
  localStorage.removeItem("currentUser");
};