import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";

// Fixed: Using relative folder paths instead of path aliases to satisfy Turbopack
import dbConnect from "../../../../lib/db"; 
import User from "../../../../models/User";

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (account.provider === "google") {
        await dbConnect();
        const existingUser = await User.findOne({ email: user.email });
        
               if (!existingUser) {
          // 🔥 Check if the incoming Google email is your specific administrative handle
          const isAdminEmail = user.email === "aditya.133131.kumar@gmail.com";

          await User.create({
            name: user.name,
            email: user.email,
            image: user.image,
            role: isAdminEmail ? "ADMIN" : "NEW_USER" // Dynamic fallback assignment
          });
        }

      }
      return true;
    },

    async jwt({ token, user, trigger, session }) {
      if (trigger === "update" && session?.role) {
        token.role = session.role;
      }
      if (user) {
        await dbConnect();
        const dbUser = await User.findOne({ email: token.email });
        token.id = dbUser ? dbUser._id.toString() : user.id;
        token.role = dbUser ? dbUser.role : "NEW_USER";
      }
      return token;
    },

    async session({ session, token }) {
      if (token) {
        session.user.id = token.id;
        session.user.role = token.role;
      }
      return session;
    }
  },
  pages: {
    signIn: "/login",
  },
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
