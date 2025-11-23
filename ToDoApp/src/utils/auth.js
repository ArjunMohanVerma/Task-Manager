export const isLoggedIn = () => {
  return !!localStorage.getItem("token"); // or sessionStorage
};

export const logoutUser = () => {
  localStorage.removeItem("token");
};