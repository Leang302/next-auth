export interface UserLogin {
  email: String;
  password: String;
}
export interface User {
  id: String;
  username: String;
  email: String;
  firstName: String;
  lastName: String;
}

export interface AuthToken {
  token: String;
  refreshToken: String;
}
