import { useRef, useEffect } from "react";

const useCloseModalRef = (closeFn, captureBubbling = true) => {
  const modalRef = useRef();

  useEffect(() => {
    const handleClick = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        closeFn();
      }
    };
    document.addEventListener("click", handleClick, captureBubbling);

    return () =>
      document.removeEventListener("click", handleClick, captureBubbling);
  }, [closeFn, captureBubbling]);

  return modalRef;
};

export { useCloseModalRef };
