//src/auth.js
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import KeycloakProvider from "next-auth/providers/keycloak"; // Correct provider name
import { UserLogin } from "@/types";
import { signInService } from "@/services/authService";
export const { handlers, auth, signIn, signOut } = NextAuth({
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/portal",
    error: "/error",
  },
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: {},
        password: {},
      },
      async authorize(credentials) {
        try {
          const user = await signInService(credentials as UserLogin);
          if (!user) {
            throw new Error("Invalid credentials");
          }
          return user;
        } catch (error) {
          console.error("Authorize error:", error);
          return null;
        }
      },
    }),

    KeycloakProvider({
      clientId: process.env.KEYCLOAK_CLIENT_ID ?? "default-client-id",
      clientSecret: process.env.KEYCLOAK_CLIENT_SECRET ?? "default-secret",
      issuer:
        process.env.KEYCLOAK_ISSUER ?? "http://localhost:8080/realms/myrealm",
    }),
  ],
  callbacks: {
    jwt: async ({ token, user, account }) => {
      if (user) {
        token.accessToken = user.accessToken;
        token.refreshToken = user.refreshToken;
      }

      // For OAuth providers (e.g. Keycloak), tokens are in account
      if (account?.access_token) {
        token.accessToken = account.access_token;
        token.refreshToken = account.refresh_token;
      }

      return token;
    },
    session: async ({ session, token }) => {
      if (token && token.accessToken) {
        session.user.accessToken = token.accessToken;
        session.user.refreshToken = token.refreshToken;
      }
      return session;
    },
  },
  secret: process.env.AUTH_SECRET,
  // async session({ session, token }: { session: Session; token: JWT }) {
  //   session.accessToken = token.accessToken;
  //   return session;
  // },
});
