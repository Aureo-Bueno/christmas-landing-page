import styled from "styled-components";

export const HeroSection = styled.section`
  background: linear-gradient(
    180deg,
    ${({ theme }) => theme.colors.light} 0%,
    #f5e6e8 100%
  );
  padding: ${({ theme }) => theme.spacing.xl} ${({ theme }) => theme.spacing.lg};
  text-align: center;
  position: relative;
  overflow: hidden;

  &::before {
    content: "❄️";
    position: absolute;
    top: 40px;
    left: 40px;
    font-size: 4rem;
    opacity: 0.08;
    animation: spin 20s linear infinite;
  }

  &::after {
    content: "🎄";
    position: absolute;
    bottom: 40px;
    right: 40px;
    font-size: 4rem;
    opacity: 0.08;
    animation: spin 20s linear infinite reverse;
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  h2 {
    color: ${({ theme }) => theme.colors.primary};
    margin-bottom: ${({ theme }) => theme.spacing.md};
    font-size: 2.8rem;
    font-weight: 800;
    position: relative;
    z-index: 1;
  }

  p {
    font-size: 1.15rem;
    color: ${({ theme }) => theme.colors.text};
    max-width: 700px;
    margin: 0 auto ${({ theme }) => theme.spacing.lg};
    line-height: 1.8;
    position: relative;
    z-index: 1;
    font-weight: 300;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: ${({ theme }) => theme.spacing.lg};

    h2 {
      font-size: 1.8rem;
    }

    p {
      font-size: 1rem;
    }
  }
`;
