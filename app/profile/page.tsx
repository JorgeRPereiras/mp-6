import { redirect } from "next/navigation";
import { auth } from "@/auth";
import UserCard from "@/components/UserCard";
import styled from "styled-components";

const PageWrapper = styled.div`
    background-color: #DCD7C9;
    /*90% width*/
    width: 90%;
    /*vertical margin of (0) and horizontal margin in (auto)*/
    margin: 0 auto;
    /*font in form of [font-style] [font-variant] [font-weight] [font-size] [font-family]*/
    font: normal small-caps bold calc(2px + 1.5vw) arial, helvetica, sans-serif;
    /*No white spaces at the bottom*/
    height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
`;

const StyledTitle = styled.h1`
    color: #2C3639;
`;

export default async function ProfilePage() {
    //get the current user's session
    const session = await auth();
    //redirect to homepage if user is not signed in
    if (!session?.user) redirect("/");

    // Get user information from the session
    const { name, username, email, image } = session.user;

    return (
        <PageWrapper>
            <StyledTitle>YOUR PROFILE</StyledTitle>
            <UserCard name={name} username={username} email={email} image={image} />
        </PageWrapper>
    );
}