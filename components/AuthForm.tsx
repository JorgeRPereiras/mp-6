import { signIn } from "@/auth";
import styled from "styled-components";

const PageWrapper = styled.div`
    background-color: #DCD7C9;
    /*90% width*/
    width: 90%;
    /*vertical margin of (0) and horizontal margin in (auto)*/
    margin: 0 auto;
    /*font in form of [font-style] [font-variant] [font-weight] [font-size] [font-family]*/
    font: normal small-caps bold calc(2px + 2vw) verdana, arial, helvetica, sans-serif;
    /*No white spaces at the bottom*/
    height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
`;

const StyledButton = styled.button`
    background-color: #F0EDE5;
    color: #2C3639;
    border: 2px solid #A27B5C;
    border-radius: 8px;
    padding: 5%;
    font: bold calc(2px + 1vw) Verdana, Arial, Helvetica, sans-serif;
    cursor: pointer;
`;

export default function AuthForm() {
    return (
        <PageWrapper>
            <form
                //sign in with GitHub and redirect to the profile page
                action={async () => {
                    "use server";
                    await signIn("github", { redirectTo: "/profile" });
                }}
            >
                <StyledButton>
                    Sign in with GitHub
                </StyledButton>
            </form>
        </PageWrapper>
    );
}