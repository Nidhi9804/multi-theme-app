import { useEffect, useState } from "react";
import styled from "styled-components";
import { useTheme } from "../context/ThemeContext";
import axios from "axios";
import { Link, useLocation } from 'react-router-dom';
import { API_URL } from '../Api'; 
import Loader from "../components/Loader";

interface Product {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
}
const Container = styled.div<{ layout: string }>`
  display: flex;
  flex-direction: ${({ layout }) => (layout === 'sidebar' ? 'row' : 'column')};
  padding: 2rem;
  margin-top: ${({ layout }) => (layout === 'sidebar' ? '120px' : '90px')};
  background-color: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.color};
  font-family: ${({ theme }) => theme.font};
  min-height: 100vh;
  @media (max-width: 768px) {
    flex-direction: column;
    margin-top: 16vh;

  }
 
`;


const Sidebar = styled.aside`
  width: 220px;
  padding: 1rem;
  border-radius: 10px;
  margin-right: 1.5rem;
  position: relative;        
  z-index: 1;                 
  overflow: hidden;        
`;


const Content = styled.section<{ layout: string }>`
  flex: 1;
  position: relative;
  z-index: 2;

  ${({ layout }) =>
    layout === 'sidebar' &&
    `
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
          width: 69% !important;
        `
        : `
          margin-left: 0;
          width: 100%;
        `}
    padding: 0 0.5rem;
    margin-top: 1vh;
  }
`;


const Grid = styled.div<{ layout: string }>`
  display: grid;
  grid-template-columns: ${({ layout }) =>
    layout === 'grid' ? 'repeat(auto-fit, minmax(200px, 1fr))' : '1fr'};
  gap: 1.5rem;
  position: relative;      
  overflow: visible;      
`;

const ProductCard = styled.div`
  background: #fff;
  color: #000;
  padding: 1rem;
  border-radius: 10px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 300px;
  border: 1px solid #ddd;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  will-change: transform;
  position: relative;          

  &:hover {
    transform: scale(1.02);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
    z-index: 10;              
  }
`;
  

const ProductImage = styled.img`
  width: 100%;
  height: 150px;
  object-fit: contain;
  margin-bottom: 1rem;
  flex-shrink: 0;
`;
const MainContentWrapper = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`;
const BottomInfo = styled.div`
  margin-top: auto;
  padding-top: 1rem;
  border-top: 1px solid #ccc;
  min-height: 60px; 
  display: flex;
  flex-direction: column;
  justify-content: center;
  font-size: 0.9rem;

  h4 {
    margin: 0;
    font-size: 0.95rem;
    font-weight: 500;
    line-height: 1.2;
  }

  p {
    margin: 0.25rem 0 0;
  }
`;
const ShopButton = styled.button`
  margin-top: 0.5rem;
  padding: 0.6rem 1.2rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: #fff;
  background: linear-gradient(135deg, #ff7e5f, #feb47b);
  border: none;
  border-radius: 25px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);

  &:hover {
    transform: translateY(-2px) scale(1.02);
    box-shadow: 0 6px 15px rgba(0, 0, 0, 0.25);
    background: linear-gradient(135deg, #feb47b, #ff7e5f); 
  }
`;
const CategoryBar = styled.div<{ layout: string }>`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
  margin-top: 1rem;

  ${({ layout }) =>
    layout === 'sidebar' &&
    `
      margin-left: 0px;
    `}

  @media (max-width: 768px) {
    ${({ layout }) =>
      layout === 'sidebar'
        ? `margin-left: 200px;`
        : `margin-left: 0;`}
  }

  @media (max-width: 480px) {
    ${({ layout }) =>
      layout === 'sidebar'
        ? `margin-left: 100px;`
        : `margin-left: 0;`}
  }

  a {
    padding: 0.5rem 1rem;
    background: transparent;
    color: ${({ theme }) => theme.color};
    border: 1px solid ${({ theme }) => theme.color};
    border-radius: 5px;
    text-decoration: none;
    font-size: 0.9rem;

    &:hover {
      background: ${({ theme }) => theme.color};
      color: ${({ theme }) => theme.background};
    }
  }
`;



export default function Explore() {
    const { theme } = useTheme();
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(false);

    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const selectedCategory = queryParams.get("category");

    const fetchProducts = async () => {
     

        setLoading(true);
        try {
            const res = await axios.get<Product[]>(`${API_URL}/products`);
            console.log(res.data ,"data")
            setProducts(res.data);
        } catch (err) {
            console.error("Failed to fetch products", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const filteredProducts = selectedCategory
        ? products.filter((p) => p.category === selectedCategory)
        : products;

    return (
        <Container layout={theme.layout}>
        {theme.layout === 'sidebar' && <Sidebar />}   {/* Only for theme 2 */}
        <MainContentWrapper>
          <CategoryBar layout={theme.layout}>
            <Link to="/explore">All</Link>
            <Link to="/explore?category=electronics">Electronics</Link>
            <Link to="/explore?category=men's clothing">Clothing</Link>
            <Link to="/explore?category=jewelery">Accessories</Link>
          </CategoryBar>
      
          <Content layout={theme.layout}>
            <h1 style={{ marginBottom: "1.5rem" }}>
              {selectedCategory ? `Category: ${selectedCategory}` : "Explore Products"}
            </h1>
      
            {loading ? (
              <Loader />
            ) : (
              <Grid layout={theme.layout}>
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((item) => (
                    <ProductCard key={item.id}>
                      <ProductImage src={item?.image} alt={item?.title} />
                      <BottomInfo>
                        <h4>{item?.title.length > 12 ? item.title.slice(0, 40) + "..." : item.title}</h4>
                        <p>${item?.price}</p>
                        <Link to={`/product/${item.id}`}>
                          <ShopButton>Shop Now</ShopButton>
                        </Link>
                      </BottomInfo>
                    </ProductCard>
                  ))
                ) : (
                  <p>No products found in this category.</p>
                )}
              </Grid>
            )}
          </Content>
        </MainContentWrapper>
      </Container>
      
    );
}
