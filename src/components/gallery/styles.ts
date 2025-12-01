import styled from "styled-components";

export const GallerySection = styled.section`
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.secondary} 0%,
    ${({ theme }) => theme.colors.primary} 100%
  );
  padding: ${({ theme }) => theme.spacing.xl} ${({ theme }) => theme.spacing.lg};
  color: ${({ theme }) => theme.colors.light};
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    width: 400px;
    height: 400px;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 50%;
    top: -100px;
    right: -100px;
  }

  &::after {
    content: "";
    position: absolute;
    width: 300px;
    height: 300px;
    background: rgba(255, 215, 0, 0.08);
    border-radius: 50%;
    bottom: -50px;
    left: -50px;
  }

  h2 {
    text-align: center;
    color: ${({ theme }) => theme.colors.light};
    margin-bottom: ${({ theme }) => theme.spacing.xl};
    font-size: 2.8rem;
    font-weight: 800;
    position: relative;
    z-index: 1;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: ${({ theme }) => theme.spacing.lg};

    h2 {
      font-size: 1.8rem;
      margin-bottom: ${({ theme }) => theme.spacing.lg};
    }
  }
`;

export const GalleryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${({ theme }) => theme.spacing.lg};
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 1;

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    gap: ${({ theme }) => theme.spacing.md};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.md};
  }
`;

export const GalleryItem = styled.div`
  background: rgba(255, 255, 255, 0.12);
  border-radius: 16px;
  padding: ${({ theme }) => theme.spacing.lg};
  text-align: center;
  backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.25);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.1),
      transparent
    );
    transition: left 0.5s ease;
  }

  &:hover {
    transform: translateY(-8px);
    background: rgba(255, 255, 255, 0.18);
    border-color: rgba(255, 255, 255, 0.4);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.2);

    &::before {
      left: 100%;
    }

    .emoji {
      transform: scale(1.2) rotate(5deg);
    }
  }

  .emoji {
    font-size: 3.5rem;
    margin-bottom: ${({ theme }) => theme.spacing.md};
    display: block;
    transition: transform 0.3s ease;
  }

  h4 {
    color: ${({ theme }) => theme.colors.light};
    margin-bottom: ${({ theme }) => theme.spacing.sm};
    font-size: 1.2rem;
    font-weight: 700;
  }

  p {
    color: rgba(255, 255, 255, 0.85);
    font-size: 0.9rem;
    margin: 0;
    line-height: 1.6;
    font-weight: 300;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: ${({ theme }) => theme.spacing.md};

    .emoji {
      font-size: 2.8rem;
    }

    h4 {
      font-size: 1.1rem;
    }
  }
`;
