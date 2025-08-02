import styled from 'styled-components';
import { useTheme } from '../context/ThemeContext';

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
    margin-top: 3vh; 
  }
`;
export const Contact = () => {
  const { theme } = useTheme();

  return (
    <Container layout={theme.layout}>
     

      <Content>
        <h2>📞 Contact Us</h2>
        <p>Have questions, suggestions, or feedback? We'd love to hear from you!</p>

        <h3>📬 Reach Out</h3>
        <ul>
          <li><strong>Email:</strong> <a href="mailto:hr@hipster-inc.com">hr@hipster-inc.com</a></li>
          <li><strong>Support:</strong> support@hipster-inc.com</li>
          <li><strong>Phone:</strong> +1 (123) 456-7890</li>
        </ul>

        <h3>📍 Our Location</h3>
        <p>Hipster Inc., 42 Innovation Street, Silicon Valley, CA 94043, USA</p>

        <h3>💬 Let's Connect</h3>
        <p>Follow us on social media for updates, offers, and the latest drops.</p>
      </Content>
    </Container>
  );
};
