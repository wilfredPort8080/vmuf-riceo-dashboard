import { createContext, useContext, useState } from "react";
import { createPortal } from "react-dom";
import { HiEllipsisVertical } from "react-icons/hi2";
import styled, { css } from "styled-components";
import { useCloseModalRef } from "../hook/useCloseModalRef";

const StyledMenu = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  position: relative;
`;

const StyledToggle = styled.button`
  background: none;
  border: none;
  padding: 0.4rem;
  border-radius: var(--border-radius-sm);
  transform: translateX(0.8rem);
  transition: all 0.2s;

  &:hover {
    background-color: var(--color-grey-100);
  }

  & svg {
    width: 2.4rem;
    height: 2.4rem;
    color: var(--color-grey-700);
  }
`;

const StyledList = styled.ul`
  position: absolute;
  width: 16rem;
  background-color: var(--color-grey-0);
  box-shadow: var(--shadow-md);
  border-radius: var(--border-radius-md);
  /* 
  right: ${(props) => props.$position.x}px;
  top: ${(props) => props.$position.y}px; */

  right: 2.5rem;
`;

const StyledButton = styled.button`
  width: 100%;
  text-align: left;
  background: none;
  border: none;
  padding: 1.2rem 2.4rem;
  font-size: 1.4rem;
  transition: all 0.2s;

  display: flex;
  align-items: center;
  gap: 1.6rem;

  &:hover {
    background-color: var(--color-grey-50);
  }

  & svg {
    width: 1.6rem;
    height: 1.6rem;
    color: var(--color-grey-400);
    transition: all 0.3s;
    margin-top: 0.3rem;

    color: ${(propsColor) =>
      propsColor.type === "delete" &&
      css`
  var(--color-red-700)`};
  }
`;

const MenuCompoundContext = createContext();

const MenuCompound = ({ children }) => {
  const [openToggleWindowId, setOpenToggleWindow] = useState("");
  const [modalPosition, setModalPosition] = useState(null);

  const openModal = (id) => setOpenToggleWindow(id);
  const closeModal = () => setOpenToggleWindow("");

  const value = {
    openToggleWindowId,
    openModal,
    closeModal,
    modalPosition,
    setModalPosition,
  };

  return (
    <MenuCompoundContext.Provider value={value}>
      {children}
    </MenuCompoundContext.Provider>
  );
};

const Toggle = ({ resourceId }) => {
  const { openModal, openToggleWindowId, closeModal, setModalPosition } =
    useContext(MenuCompoundContext);

  const handleToggleClick = (e) => {
    e.stopPropagation();
    const rect = e.target.closest("button").getBoundingClientRect();

    // 👇 Position beside the button icon
    setModalPosition({
      x: rect.right + window.scrollX + 8, // 8px gap to the right of button
      y: rect.top + window.scrollY, // aligned with button top
    });

    openToggleWindowId === "" || openToggleWindowId !== resourceId
      ? openModal(resourceId)
      : closeModal();
  };

  return (
    <StyledToggle onClick={handleToggleClick}>
      <HiEllipsisVertical />
    </StyledToggle>
  );
};

const ListMenus = ({ children, resourceId }) => {
  const { openToggleWindowId, modalPosition, closeModal } =
    useContext(MenuCompoundContext);
  const modalRef = useCloseModalRef(closeModal, false);

  if (openToggleWindowId !== resourceId) return null;

  return (
    <StyledList $position={""} ref={modalRef}>
      {children}
    </StyledList>
  );
};

const Button = ({ children, icon, onClick, type }) => {
  const { closeModal } = useContext(MenuCompoundContext);

  const handleClick = () => {
    onClick?.();
    closeModal();
  };

  return (
    <li>
      <StyledButton onClick={handleClick} type={type}>
        <span>{icon}</span> {children}
      </StyledButton>
    </li>
  );
};

MenuCompound.Menu = StyledMenu;
MenuCompound.Toggle = Toggle;
MenuCompound.ListMenus = ListMenus;
MenuCompound.Button = Button;

export default MenuCompound;
