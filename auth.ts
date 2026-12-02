import NextAuth, { type DefaultSession } from "next-auth";
import GitHub from "next-auth/providers/github";

declare module "next-auth" {
    interface Session {
        user: { username?: string } & DefaultSession["user"];
    }
}

export const { handlers, auth, signIn, signOut } = NextAuth({
    //use GitHub as the OAuth provider
    providers: [GitHub],
    callbacks: {
        //get the GitHub username and save it in the token
        jwt({ token, profile }) {
            if (profile) token.username = profile.login as string;
            return token;
        },
        //add the username to the session
        session({ session, token }) {
            session.user.username = token.username as string | undefined;
            return session;
        },
    },
});