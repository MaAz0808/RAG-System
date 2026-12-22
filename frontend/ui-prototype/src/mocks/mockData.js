
export const demoUsers = [
  {
    id: 1,
    name: "Demo User",
    email: "user@intellistudy.com",
    password: "User@123",
    role: "USER",
    status: "ACTIVE",
  },
  {
    id: 2,
    name: "Administrator",
    email: "admin@intellistudy.com",
    password: "Admin@123",
    role: "ADMIN",
    status: "ACTIVE",
  },
];

export function getUsers() {
  const storedUsers = localStorage.getItem(
    "intellistudy_mock_users"
  );

  return storedUsers
    ? JSON.parse(storedUsers)
    : demoUsers;
}

export function saveUsers(users) {
  localStorage.setItem(
    "intellistudy_mock_users",
    JSON.stringify(users)
  );
}
