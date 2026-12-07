import { useContext, useState, createContext, cloneElement } from "react";
import { createPortal } from "react-dom";
import { HiXMark } from "react-icons/hi2";
import styled, { keyframes } from "styled-components";
import { useCloseModalRef } from "../hook/useCloseModalRef";
// Animation: scale up from center
const scaleIn = keyframes`
  from {
    transform: translate(-50%, -50%) scale(0.8);
    opacity: 0;
  }
  to {
    transform: translate(-50%, -50%) scale(1);
    opacity: 1;
  }
`;

const StyledModal = styled.div`
  position: fixed;
  top: 50%;
  left: 50%;

  transform: translate(-50%, -50%);

  background-color: var(--color-grey-0);
  border-radius: var(--border-radius-sm);
  box-shadow: var(--shadow-lg);
  padding: 3.2rem 4rem;
  z-index: 1001;
  animation: ${scaleIn} 0.4s ease forwards;
`;

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100dvh;
  background-color: var(255, 255, 255, 0.1);
  backdrop-filter: blur(4px);
  z-index: 1000;

  opacity: 0;
  animation: fadeIn 0.4s ease forwards;

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`;

const Button = styled.button`
  background: none;
  border: none;
  padding: 0.4rem;

  border-radius: var(--border-radius-sm);
  position: absolute;
  top: 0.5rem;
  right: 0.7rem;

  transition: all 0.2s ease-in;

  &:hover {
    background-color: var(--color-grey-100);
  }

  & svg {
    width: 2.4rem;
    height: 2.4rem;
    fill: var(--color-grey-500);
    stroke: var(--color-grey-500);
    color: var(--color-grey-500);
  }
`;

//createcontext access the parents
const ModalContext = createContext();

//Parent Component
const Modal = ({ children }) => {
  const [isOpenWindow, setIsOpenWindow] = useState("");
  const openSelectedWindow = (name) => setIsOpenWindow(name);
  const closeSelectedWindow = () => setIsOpenWindow("");

  const value = {
    isOpenWindow,
    openSelectedWindow,
    closeSelectedWindow,
  };

  return (
    <ModalContext.Provider value={value}>{children}</ModalContext.Provider>
  );
};

//child component
const OpenButton = ({ children, buttonClick: nameModalOpen }) => {
  const { openSelectedWindow } = useContext(ModalContext);
  return cloneElement(children, {
    onClick: () => openSelectedWindow(nameModalOpen),
  });
};

const Window = ({ children, name }) => {
  const { isOpenWindow, closeSelectedWindow } = useContext(ModalContext);
  const { modalRef } = useCloseModalRef(closeSelectedWindow, true);
  if (name !== isOpenWindow) return null;

  //create outside the Dom element
  return createPortal(
    <Overlay>
      <StyledModal ref={modalRef}>
        <Button onClick={closeSelectedWindow}>
          <HiXMark />
        </Button>

        <div>
          {cloneElement(children, {
            handleModal: closeSelectedWindow,
            OpenModel: isOpenWindow,
          })}
        </div>
      </StyledModal>
    </Overlay>,
    document.body,
  );
};

Modal.OpenButton = OpenButton;
Modal.Window = Window;

export default Modal;
