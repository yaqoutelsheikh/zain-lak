import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    // Google OAuth
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),

    // Email & Password
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // هنا ستربط لاحقاً بالـ API الخاص بالمشروع
        // مؤقتاً نستخدم بيانات وهمية للتطوير
        if (
          credentials?.email === "test@zainlak.com" &&
          credentials?.password === "password123"
        ) {
          return {
            id: "1",
            name: "Test User",
            email: "test@zainlak.com",
            role: "user",
          };
        }
        return null;
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role ?? "user";
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        (session.user as any).role = token.role;
      }
      return session;
    },
  },

  pages: {
    signIn: "/auth/login",  // ← هذا صح
    error: "/auth/error",
  },

  session: {
    strategy: "jwt",
  },
});
