import { auth, signIn, signOut } from "@/auth";

export default async function AuthForm() {
    const session = await auth();

    if (!session?.user) {
        return (
            <form
                action={async () => {
                    "use server";
                    await signIn("github");
                }}
            >
                <button type="submit">Sign in with GitHub</button>
            </form>
        );
    }

    const { name, email, username, image } = session.user;

    return (
        <div>
            {image && (
                <img src={image} alt={`${name}'s profile`} width={96} height={96} />
            )}
            <p>Name: {name}</p>
            <p>Username: {username}</p>
            <p>Email: {email ?? "Not available"}</p>

            <form
                action={async () => {
                    "use server";
                    await signOut();
                }}
            >
                <button type="submit">Sign out</button>
            </form>
        </div>
    );
}