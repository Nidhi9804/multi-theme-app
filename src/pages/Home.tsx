import React from 'react';
import styled from 'styled-components';
import { useTheme } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';


const Container = styled.main<{ layout: string }>`
  display: flex;
  flex-direction: ${({ layout }) => (layout === 'sidebar' ? 'row' : 'column')};
  padding: 2rem 1rem; 
  background-color: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.color};
  font-family: ${({ theme }) => theme.font};
  gap: 2rem;
  min-height: 100vh;
  width: 100vw;
  height:100vh;
  overflow-x: hidden;  
  box-sizing: border-box;
`;


const Content = styled.section<{ layout: string }>`
  flex: 1;
  position: relative;
  z-index: 2;

  ${({ layout }) =>
    layout === 'sidebar' &&
    `
      margin-left: 220px; 
    `}

  @media (max-width: 768px) {
    ${({ layout }) =>
      layout === 'sidebar'
        ? `margin-left: 200px;` 
        : `margin-left: 0;`}
    margin-top: 8vh;
    padding: 0 1rem;
  }

  @media (max-width: 480px) {
    ${({ layout }) =>
      layout === 'sidebar'
        ? `
            margin-left: 100px;
            width: 70%;
          `
        : `
            margin-left: 0;
            width: 100%;
          `}
    padding: 0 0.5rem;
    margin-top: 1vh;
  }
`;



const Hero = styled.div`
  text-align: center;
  margin-bottom: 2rem;
`;

const Title = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 1rem;
  margin-top: 24vh;

  @media (max-width: 820px) {
    margin-top: 10vh; 
  }

  @media (max-width: 480px) {
    margin-top: 19vh; 
  }
  @media (max-width: 1024px) {
    margin-top: 8vh;
  }

`;



const Paragraph = styled.p`
  font-size: 1.2rem;
  max-width: 600px;
  margin: 0 auto 1.5rem;
`;

const Button = styled.button`
  background-color: ${({ theme }) => theme.color};
  color: ${({ theme }) => theme.background};
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 5px;
  font-family: ${({ theme }) => theme.font};
  font-size: 1rem;
  cursor: pointer;
  transition: 0.3s ease;

  &:hover {
    opacity: 0.85;
  }
`;

const FeatureGrid = styled.div<{ layout: string }>`
  display: grid;
  grid-template-columns: ${({ layout }) =>
    layout === "grid" || layout === "sidebar"
      ? "repeat(auto-fit, minmax(260px, 1fr))"
      : "1fr"};
  gap: 2rem;
  padding: 2rem 0;

  @media (max-width: 768px) {
    display: flex;
    flex-direction: row;
    overflow-x: auto;
    gap: 1rem;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    white-space: nowrap;

    &::-webkit-scrollbar {
      display: none;
    }
  }
`;


const FeatureCard = styled.div`
  background: linear-gradient(135deg, #f9f9f9, #ffffff);
  border-radius: 16px;
  padding: 1.5rem;
  text-align: center;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;
  scroll-snap-align: start;

  @media (max-width: 768px) {
    min-width: 260px;
    max-width: 280px;
    flex-shrink: 0;
  }

  &:hover {
    transform: translateY(-5px) scale(1.02);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.12);
  }

  h4 {
    margin-top: 1rem;
    font-size: 1.2rem;
    font-weight: 600;
    color: #000;
  }

  p {
    margin-top: 0.5rem;
    font-size: 0.95rem;
    color: #555;
  }
`;


const FeatureImage = styled.img`
  width: 100%;
  max-height: 180px;
  object-fit: contain;
  border-radius: 12px;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.03);
  }
`;

// ---------- Component ----------
export const Home: React.FC = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const handleNavigation=()=>{
  console.log("navigate")
navigate('/explore')
}
  return (
    <Container layout={theme.layout}>
     

<Content layout={theme.layout}>
        <Hero>
          <Title>Welcome to the Theme Showcase</Title>
          <Paragraph>
            Experience dynamic layouts with just a theme switch! Each theme changes fonts, colors, and page structure.
          </Paragraph>
          <Button onClick={() => (handleNavigation())}>Explore Now</Button>
        </Hero>

        <FeatureGrid layout={theme.layout}>
          <FeatureCard>
            <FeatureImage src="	https://fakestoreapi.com/img/61mtL65D4cL._AC_SX679_.jpg" alt="Feature 1" />
            <h4>Tech Essentials You Can't Misss</h4>
          </FeatureCard>

          <FeatureCard>
            <FeatureImage src="https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg" alt="Feature 2" />
            <h4>Wardrobe Winners This Season</h4>
          </FeatureCard>

          <FeatureCard>
            <FeatureImage src="https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_.jpg" alt="Feature 3" />
            <h4>Trending in Accessories</h4>
          </FeatureCard>
        </FeatureGrid>
      </Content>
    </Container>
  );
};
