import styled, { keyframes } from 'styled-components';

const bounce = keyframes`
  0%, 80%, 100% { transform: scale(0); } 
  40% { transform: scale(1.0); }
`;

const DotsWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 2rem 0;
  gap: 10px;
`;

const Dot = styled.div<{ delay: string }>`
  width: 12px;
  height: 12px;
  background-color: ${({ theme }) => theme.color};
  border-radius: 50%;
  animation: ${bounce} 1.4s infinite ease-in-out both;
  animation-delay: ${({ delay }) => delay};
`;

const LoaderText = styled.p`
  text-align: center;
  font-family: ${({ theme }) => theme.font};
  color: ${({ theme }) => theme.color};
  margin-top: 0.5rem;
`;
const wave = keyframes`
  0% { height: 10px; }
  50% { height: 40px; }
  100% { height: 10px; }
`;

const Loader = () => (
  <>
    <DotsWrapper>
      <Dot delay="0s" />
      <Dot delay="0.2s" />
      <Dot delay="0.4s" />
    </DotsWrapper>
    <LoaderText>Finding best products for you...</LoaderText>
  </>
);

export default Loader;
