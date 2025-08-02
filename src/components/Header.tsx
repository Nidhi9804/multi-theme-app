import React, { useState, useRef, useEffect } from 'react';
import styled, { css } from 'styled-components';
import { useTheme } from '../context/ThemeContext';
import { Link } from 'react-router-dom';

const HeaderBar = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  padding: 1rem 2rem;
  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.color};
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  z-index: 999;
  font-family: ${({ theme }) => theme.font};
  border-bottom: 1px solid ${({ theme }) => theme.color};
  transition: all 0.4s ease;
  box-sizing: border-box;

  @media (max-width: 768px) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 1rem;
    gap: 1rem;
  }
`;

const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const Hamburger = styled.div`
  display: none;
  flex-direction: column;
  cursor: pointer;
  margin-left: 1rem;

  span {
    height: 3px;
    width: 25px;
    background: ${({ theme }) => theme.color};
    margin: 4px 0;
    transition: 0.4s;
  }

  @media (max-width: 768px) {
    display: flex;
  }
`;

const NavLinks = styled.nav<{ isSidebar: boolean; isMobileMenuOpen?: boolean }>`
  display: flex;
  gap: 1rem;

  ${({ isSidebar, isMobileMenuOpen }) =>
    isSidebar
      ? css`
          flex-direction: column;
          position: fixed;
          top: 110px;
          left: 0;
          background: ${({ theme }) => theme.background};
          width: auto;
          padding: 1rem;
          border-right: 1px solid ${({ theme }) => theme.color};
          height: calc(100vh - 80px);

          @media (max-width: 768px) {
            margin-top: 6vh;
          }

          @media (max-width: 480px) {
            margin-top: 7vh;
          }
        `
      : css`
          @media (max-width: 768px) {
            position: absolute;
            top: 55%;
            left: 1rem;
            right: 1rem;
            background: ${({ theme }) => theme.background};
            flex-direction: column;
            align-items: stretch;
            display: ${isMobileMenuOpen ? 'flex' : 'none'};
            z-index: 998;
            padding: 1rem;
            box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
            border-radius: 10px;
          }

          @media (min-width: 769px) {
            flex-direction: row;
            align-items: center;
          }
        `}

  a {
    padding: 0.5rem 1rem;
    background: transparent;
    color: ${({ theme }) => theme.color};
    border: 1px solid ${({ theme }) => theme.color};
    border-radius: 5px;
    text-decoration: none;
    text-align: center;
    width: auto;

    &:hover {
      background: ${({ theme }) => theme.color};
      color: ${({ theme }) => theme.background};
    }
  }
`;

const DropdownWrapper = styled.div`
  position: relative;
  width: 100%;
  max-width: 220px;
  font-family: ${({ theme }) => theme.font};
`;

const DropdownHeader = styled.div`
  background: ${({ theme }) => theme.color};
  color: ${({ theme }) => theme.background};
  padding: 0.6rem 0.6rem;
  border-radius: 8px;
  cursor: pointer;
  user-select: none;
  transition: all 0.3s ease;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;

const DropdownList = styled.ul<{ isOpen: boolean }>`
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  width: 100%;
  max-width: 220px;
  max-height: ${({ isOpen }) => (isOpen ? '300px' : '0')};
  opacity: ${({ isOpen }) => (isOpen ? 1 : 0)};
  background: ${({ theme }) => theme.color};
  color: ${({ theme }) => theme.background};
  border-radius: 8px;
  overflow: hidden;
  transition: all 0.3s ease;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  z-index: 99;
  list-style: none;
  padding: ${({ isOpen }) => (isOpen ? '0.3rem 0' : '0')};
`;

const DropdownItem = styled.li`
  padding: 0.6rem 1rem;
  cursor: pointer;
  transition: background 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.background};
    color: ${({ theme }) => theme.color};
  }
`;

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { themeName, setThemeName } = useTheme();
  const isSidebar = themeName === 'theme2';
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(prev => !prev);
  const toggleDropdown = () => setIsOpen(prev => !prev);

  const handleClickOutside = (e: MouseEvent) => {
    if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      <HeaderBar>
        <LogoContainer>
          <h1>🎨 Theme App</h1>
          {!isSidebar && (
            <Hamburger onClick={toggleMobileMenu}>
              <span></span>
              <span></span>
              <span></span>
            </Hamburger>
          )}
        </LogoContainer>

        {!isSidebar && (
          <NavLinks isSidebar={false} isMobileMenuOpen={isMobileMenuOpen}>
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
            <Link to="/about" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
            <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
          </NavLinks>
        )}

        <DropdownWrapper ref={dropdownRef}>
          <DropdownHeader onClick={toggleDropdown}>
            {themeName === 'theme1' ? ' Theme 1' : themeName === 'theme2' ? ' Theme 2' : ' Theme 3'}
            <span>▼</span>
          </DropdownHeader>
          <DropdownList isOpen={isOpen}>
            <DropdownItem onClick={() => { setThemeName('theme1'); setIsOpen(false); }}> Theme 1 </DropdownItem>
            <DropdownItem onClick={() => { setThemeName('theme2'); setIsOpen(false); }}> Theme 2 </DropdownItem>
            <DropdownItem onClick={() => { setThemeName('theme3'); setIsOpen(false); }}> Theme 3 </DropdownItem>
          </DropdownList>
        </DropdownWrapper>
      </HeaderBar>

      {isSidebar && (
        <NavLinks isSidebar={true}>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </NavLinks>
      )}
    </>
  );
};
