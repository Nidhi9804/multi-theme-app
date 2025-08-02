// ProductDetails.tsx
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Loader from './Loader';
import { useTheme } from '../context/ThemeContext';

const Container = styled.div<{ layout: string }>`
  display: flex;
  flex-direction: row;
  gap: 2rem;
  padding: 2rem;
  margin-top: 100px;
  background-color: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.color};
  font-family: ${({ theme }) => theme.font};
  min-height: 100vh;
  margin-left: ${({ layout }) => (layout === 'sidebar' ?  '100px' : '0px')};

  @media (max-width: 768px) {
    flex-direction: column;

  }
  @media (max-width: 480px) {
    ${({ layout }) =>
      layout === 'sidebar'
        ? `
          margin-left: 100px;
          width: 73% !important;
          margin-top: 1vh;

        `
        : `
          margin-left: 0;
          width: 100%;
        `}
    padding: 0 0.5rem;
    margin-top: 1vh;
  }
@media (max-width: 820px) {
    margin-top: 114px;
}
`;

const Image = styled.img`
  width: 300px;
  height: 300px;
  object-fit: contain;
`;
const Left = styled.div`
display:flex;
  flex: 1;

  @media (max-width: 768px) {
    align-items: flex-start;
    margin-top: 80px
    margin-left: 28%;
    min-width: 100%;

  }
`;
const Right = styled.div`
display:flex;

  flex: 1;
  

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;
const Info = styled.div`
  display: flex;
  flex-direction: column;

  h2 {
    margin-bottom: 1rem;
  }

  p {
    margin-bottom: 1rem;
    font-size: 1rem;
  }

 
  }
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
  width: fit-content;


  &:hover {
    opacity: 0.85;
  }
`;
const BackButton = styled(Button)`
  margin-bottom: 1rem;
  background-color: transparent;
  color: ${({ theme }) => theme.color};
  border: 1px solid ${({ theme }) => theme.color};

  &:hover {
    background-color: ${({ theme }) => theme.color};
    color: ${({ theme }) => theme.background};
  }
`;
interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
}

export default function ProductDetails() {
    const { theme } = useTheme();

    const { id } = useParams<{ id: string }>();
    const [product, setProduct] = useState<Product | null>(null);
    const navigate = useNavigate(); // 👈 Add this
  
    useEffect(() => {
      const fetchProduct = async () => {
        try {
          const res = await axios.get<Product>(`https://fakestoreapi.com/products/${id}`);
          setProduct(res.data);
        } catch (error) {
          console.error("Failed to fetch product", error);
        }
      };
      fetchProduct();
    }, [id]);
  
    if (!product) return <p style={{ padding: "2rem" }}><Loader/></p>;
  
    return (
      <Container layout={theme.layout}>
        <Left>
          <Image src={product.image} alt={product.title} />
        </Left>
  
        <Right>
          <Info>
            <BackButton onClick={() => navigate(-1)}>← Back</BackButton>
            <h2>{product.title}</h2>
            <p>{product.description}</p>
            <p><strong>${product.price}</strong></p>
            <Button>Buy Now</Button>
          </Info>
        </Right>
      </Container>
    );
  }
  
