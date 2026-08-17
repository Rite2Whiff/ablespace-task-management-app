export interface User {
  id: string;
  email: string;
  username: string;
  googleId: string;
  profileImg: string;
  fullName: string;
  title: string;
  role: "USER" | "ADMIN";
  createdAt: Date;
  updatedAt: Date;
}
