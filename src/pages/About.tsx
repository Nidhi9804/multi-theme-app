// src/pages/About.tsx
import React from 'react';
import styled from 'styled-components';
import { useTheme } from '../context/ThemeContext';
import { Link } from 'react-router-dom';

// Styled Components
const Container = styled.main<{ layout: string }>`
  display: flex;
  flex-direction: ${({ layout }) => (layout === 'sidebar' ? 'row' : 'column')};
  padding: 2rem;
  margin-top: 80px;
  background-color: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.color};
  font-family: ${({ theme }) => theme.font};
  min-height: 100vh;
  gap: 2rem;
  margin-left: ${({ layout }) => (layout === 'sidebar' ? '110px' : '0')}; 

  @media (max-width: 768px) {
    margin-left: ${({ layout }) => (layout === 'sidebar' ? '100px' : '0')}; 
  }

  @media (max-width: 480px) {
    margin-left: ${({ layout }) => (layout === 'sidebar' ? '100px' : '0')}; 
  }
`;

const Content = styled.section`
  flex: 1;
  max-width: 900px;
  margin: auto;
  line-height: 1.8;

  h2 {
    font-size: 2rem;
    margin-bottom: 1rem;
  }

  h3 {
    margin-top: 2rem;
  }

  strong {
    font-weight: bold;
  }

  ul {
    padding-left: 1.2rem;
  }

  a {
    color: ${({ theme }) => theme.color};
    text-decoration: underline;
  }
  @media (max-width: 768px) {
    margin-top: 7vh; 
  }

  @media (max-width: 480px) {
    margin-top: 7vh; 
  }
  @media (max-width: 820px) {
    margin-top: 5vh; 
  }
`;

export const About = () => {
  const { theme } = useTheme();

  return (
    <Container layout={theme.layout}>
     

      <Content>
        <h2>🛍️ About Us</h2>
        <p>
          Welcome, your one-stop destination for the latest in <strong>fashion</strong>,
          <strong> technology</strong>, and <strong>accessories</strong>. Whether you're looking for sleek gadgets,
          timeless clothing, or bold accessories, we’ve got you covered.
        </p>

        <h3>🌟 Why Choose Us?</h3>
        <ul>
          <li>Curated collections handpicked for quality and style.</li>
          <li>Dynamic themes and layouts for a personalized experience.</li>
          <li>Affordable luxury that fits your lifestyle.</li>
          <li>Fast, secure, and seamless checkout experience.</li>
        </ul>

        <h3>🚀 Our Mission</h3>
        <p>
          We believe that shopping should be intuitive, inspiring, and inclusive. Our platform adapts to your preferences — making the entire journey as exciting as the products you discover.
        </p>

        <h3>💬 Stay Connected</h3>
        <p>
          Follow us on social media, or drop us a message. We love hearing from our community and are always looking to improve.
        </p>
      </Content>
    </Container>
  );
};
