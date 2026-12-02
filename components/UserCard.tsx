import SignOutButton from "@/components/SignOutButton";
import styled from "styled-components";

const StyledCard = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 5%;
    width: 50%;
    background-color: #3F4E4F;
    border: 2px solid #2C3639;
    border-radius: 12px;
    text-align: center;
`;

const StyledImage = styled.img`
    border-radius: 12px;
    max-width: 30%;
    border: 3px solid #2C3639;
`;

const StyledName = styled.p`
    font-size: calc(2px + 1.5vw);
    font-weight: 700;
    padding: 1%;
    color: #DCD7C9;
`;

const StyledEmail = styled.p`
    color: #DCD7C9;
    padding: 1%;
    font-size: calc(2px + 1.5vw);
`;

type UserCardProps = {
    user: {
        name?: string | null;
        email?: string | null;
        image?: string | null;
    };
};

export default function UserCard({ user }: UserCardProps) {
    return (
        <StyledCard>
            {user.image && (
                <StyledImage src={user.image} alt="Profile picture" />
            )}
            <StyledName>{user.name ?? "Not provided"}</StyledName>
            <StyledEmail>{user.email ?? "Not provided"}</StyledEmail>
            <SignOutButton />
        </StyledCard>
    );
}