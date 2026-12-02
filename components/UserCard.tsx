import styled from "styled-components";

type UserCardProps = {
    name?: string | null;
    username?: string;
    email?: string | null;
    image?: string | null;
};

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
    border-radius: 50%;
    max-width: 30%;
    border: 3px solid #2C3639;
`;

const StyledName = styled.p`
    font-size: calc(2px + 1vw);
    font-weight: 700;
    padding: 1%;
    color: #DCD7C9;
`;

const StyledUsername = styled.p`
    color: #A27B5C;
`;

const StyledEmail = styled.p`
    color: #DCD7C9;
    padding: 1%;
    font-size: calc(2px + 1vw);
`;

export default function UserCard({ name, username, email, image }: UserCardProps) {
    return (
        <StyledCard>
            {image && (
                <StyledImage src={image} alt="Profile" />
            )}
            {name && <StyledName>{name}</StyledName>}
            <StyledUsername>@{username}</StyledUsername>
            <StyledEmail>{email ?? "No public email"}</StyledEmail>
        </StyledCard>
    );
}