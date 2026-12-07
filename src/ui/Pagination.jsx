import { HiMiniChevronLeft, HiMiniChevronRight } from "react-icons/hi2";
import { useSearchParams } from "react-router-dom";
import styled from "styled-components";

import { useState } from "react";
import { PAGE_SIZE } from "../utils/constant";

const StyledPaginantin = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const P = styled.p`
  font-size: 1.4rem;
  margin-left: 0.8rem;

  & span {
    font-weight: 700;
    font-family: "Playfair Disply", sans-serif;
  }
`;

const StyledPaginationButton = styled.div`
  display: flex;
  gap: 0.5rem;

  align-items: center;
`;

const PaginationButton = styled.button`
  border: none;
  border-radius: var(--border-radius-sm);
  font-weight: 500;
  font-size: 1.4rem;

  background-color: ${(propsBg) =>
    propsBg.$active ? " var(--color-brand-600)" : "var(--color-grey-50)"};
  color: ${(propsColor) =>
    propsColor.$active ? " var(--color-brand-50)" : "var(--color-grey-500)"};

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 0.6rem 1.2rem;
  transition: all 0.3s ease-out;

  &:has(span:last-child) {
    padding-left: 0.4rem;
  }

  &:has(span:first-child) {
    padding-right: 0.4rem;
  }
  & svg {
    height: 1.8rem;
    width: 1.8rem;
  }
  &:hover:not(:disabled) {
    background-color: var(--color-brand-600);
    color: var(--color-grey-50);
  }
`;

const Pagination = ({ numResult }) => {
  const [searchParam, setSearchParam] = useSearchParams();
  const [activeButtton, setActiveButton] = useState(null);

  const pageCount = Math.ceil(numResult / PAGE_SIZE);

  const currentPage = !searchParam.get("page")
    ? 1
    : Number(searchParam.get("page"));

  const nextPage = () => {
    const next = currentPage === pageCount ? pageCount : currentPage + 1;
    const newParam = new URLSearchParams(searchParam);
    newParam.set("page", next);
    setSearchParam(newParam);
    setActiveButton("next");
  };

  const prevPage = () => {
    const prev = currentPage === 1 ? currentPage : currentPage - 1;
    const newParam = new URLSearchParams(searchParam);
    newParam.set("page", prev);
    setSearchParam(newParam);
    setActiveButton("prev");
  };

  if (pageCount <= 1) return null;

  return (
    <StyledPaginantin>
      <P>
        Showing <span>{(currentPage - 1) * PAGE_SIZE + 1}</span> to
        <span>
          {" "}
          {currentPage === pageCount ? numResult : currentPage * PAGE_SIZE}
        </span>{" "}
        of <span>{numResult}</span> result
      </P>

      <StyledPaginationButton>
        <PaginationButton
          onClick={prevPage}
          disabled={currentPage === 1}
          $active={activeButtton === "prev"}
        >
          <HiMiniChevronLeft />
          <span>Previous</span>
        </PaginationButton>
        <P>
          <span>{currentPage}</span>
        </P>
        <PaginationButton
          onClick={nextPage}
          disabled={currentPage === pageCount}
          $active={activeButtton === "next"}
        >
          <span>Next</span>
          <HiMiniChevronRight />
        </PaginationButton>
      </StyledPaginationButton>
    </StyledPaginantin>
  );
};

export default Pagination;
