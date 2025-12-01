import styled from "styled-components";

export const Footer = styled.footer`
  background: linear-gradient(
    180deg,
    ${({ theme }) => theme.colors.dark} 0%,
    #000000 100%
  );
  color: ${({ theme }) => theme.colors.light};
  padding: ${({ theme }) => theme.spacing.lg};
  text-align: center;
  border-top: 2px solid ${({ theme }) => theme.colors.accent};
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(
      90deg,
      transparent,
      ${({ theme }) => theme.colors.accent},
      transparent
    );
  }

  p {
    margin: 0;
    font-size: 1.1rem;
    font-weight: 300;
    letter-spacing: 1px;
  }

  a {
    color: ${({ theme }) => theme.colors.accent};
    transition: color 0.3s ease;

    &:hover {
      color: ${({ theme }) => theme.colors.light};
    }
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    p {
      font-size: 0.95rem;
    }
  }
`;
