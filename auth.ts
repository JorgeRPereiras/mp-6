import NextAuth, { type DefaultSession } from "next-auth";
import GitHub from "next-auth/providers/github";

declare module "next-auth" {
    interface Session {
        user: { username?: string } & DefaultSession["user"];
    }
}

export const { handlers, auth, signIn, signOut } = NextAuth({
    providers: [GitHub],
    callbacks: {
        jwt({ token, profile }) {
            if (profile) token.username = profile.login as string;
            return token;
        },
        session({ session, token }) {
            session.user.username = token.username as string | undefined;
            return session;
        },
    },
});