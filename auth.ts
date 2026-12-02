import NextAuth from "next-auth"
import GitHub from "next-auth/providers/github"

declare module "next-auth" {
    interface User {
        username?: string;
    }
    interface Session {
        user: User & { username?: string };
    }
}

export const { handlers, auth, signIn, signOut } = NextAuth({
    providers: [GitHub],
    callbacks: {
        jwt({ token, profile }) {
            // `profile` is only present right after signing in
            if (profile) {
                token.username = profile.login as string;
            }
            return token;
        },
        session({ session, token }) {
            session.user.username = token.username as string;
            return session;
        },
    },
});