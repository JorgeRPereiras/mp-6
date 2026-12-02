import { redirect } from "next/navigation";
import { auth } from "@/auth";
import AuthForm from "@/components/AuthForm";
import styled from "styled-components";

const StyledHeader = styled.header`
    /*90% width of <body>*/
    width: 90%;
    /*vertical margin of (0) and horizontal margin in (auto)*/
    margin: 0 auto;
    /*font in form of [font-style] [font-variant] [font-weight] [font-size] [font-family]*/
    font: normal small-caps bold calc(2px + 1.5vw) verdana, arial, helvetica, sans-serif;
    /*padding to the left of header and footer*/
    padding-left: 3%;
    background-color: #2C3639;
    color: #DCD7C9;
`;

export default async function Home() {
    const session = await auth();
    if (session?.user) redirect("/profile");

    return (
        <>
            <StyledHeader>
                <h1>CS303 OAuth</h1>
            </StyledHeader>
            <AuthForm />
        </>
    );
}