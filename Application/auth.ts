import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [GitHub],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async signIn({ profile }) {
      const allowedUsers = (process.env.BOARD_GITHUB_USERS ?? "")
        .split(",")
        .map((username) => username.trim().toLowerCase())
        .filter(Boolean);

      const githubUsername =
        typeof profile?.login === "string" ? profile.login.toLowerCase() : "";

      return allowedUsers.includes(githubUsername);
    },
  },
});