"use client";

import React, { Suspense, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import styled from "styled-components";

const SearchbarInner = ({ value, onChange, placeholder = "Type your text" }) => {
  const isControlled = typeof onChange === "function";

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const urlSearch = searchParams.get("search") || "";

  const [localValue, setLocalValue] = useState(urlSearch);

  useEffect(() => {
    if (!isControlled) {
      setLocalValue(urlSearch);
    }
  }, [isControlled, urlSearch]);

  const updateUrlSearch = (nextValue) => {
    const params = new URLSearchParams(searchParams.toString());
    const trimmed = nextValue.trim();

    if (trimmed) {
      params.set("search", trimmed);
    } else {
      params.delete("search");
    }
    params.delete("page");

    const queryString = params.toString();
    router.push(queryString ? `${pathname}?${queryString}` : pathname);
  };

  useEffect(() => {
    if (isControlled) return;
    if (localValue.trim() === urlSearch) return;

    const timer = setTimeout(() => {
      updateUrlSearch(localValue);
    }, 300);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [localValue, isControlled, urlSearch]);

  const handleChange = (e) => {
    if (isControlled) {
      onChange(e);
      return;
    }
    setLocalValue(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isControlled) {
      updateUrlSearch(localValue);
    }
  };

  const handleClear = () => {
    if (isControlled) {
      onChange({ target: { value: "" } });
      return;
    }
    setLocalValue("");
    updateUrlSearch("");
  };

  const currentValue = isControlled ? (value ?? "") : localValue;

  return (
    <StyledWrapper>
      <form className="form" onSubmit={handleSubmit}>
        <button type="submit" aria-label="Search">
          <svg
            width={17}
            height={16}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-labelledby="search"
          >
            <path
              d="M7.667 12.667A5.333 5.333 0 107.667 2a5.333 5.333 0 000 10.667zM14.334 14l-2.9-2.9"
              stroke="currentColor"
              strokeWidth="1.333"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <input
          className="input"
          placeholder={placeholder}
          value={currentValue}
          onChange={handleChange}
          type="text"
        />
        <button
          className="reset"
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </form>
    </StyledWrapper>
  );
};

const Input = (props) => (
  <Suspense
    fallback={
      <div className="h-[40px] w-full rounded-[30px] border-2 border-gray-300 bg-white" />
    }
  >
    <SearchbarInner {...props} />
  </Suspense>
);

const StyledWrapper = styled.div`
  /* From uiverse.io by @satyamchaudharydev */
  width: 100%;
  min-width: 0;

  .form button {
    border: none;
    background: none;
    color: #8b8ba7;
    cursor: pointer;
    flex-shrink: 0;
  }
  .form {
    --timing: 0.3s;
    --width-of-input: 100%;
    --height-of-input: 40px;
    --border-height: 2px;
    --input-bg: #fff;
    --border-color: #2f2ee9;
    --border-radius: 30px;
    --after-border-radius: 1px;
    position: relative;
    width: var(--width-of-input);
    min-width: 0;
    height: var(--height-of-input);
    display: flex;
    align-items: center;
    padding-inline: 0.8em;
    border-radius: var(--border-radius);
    transition: border-radius 0.5s ease;
    background: var(--input-bg, #fff);
    border: 2px solid;
  }
  .input {
    font-size: 0.9rem;
    background-color: transparent;
    width: 100%;
    min-width: 0;
    height: 100%;
    padding-inline: 0.5em;
    padding-block: 0.7em;
    border: none;
  }
  .form:before {
    content: "";
    position: absolute;
    background: var(--border-color);
    transform: scaleX(0);
    transform-origin: center;
    width: 100%;
    height: var(--border-height);
    left: 0;
    bottom: 0;
    border-radius: 1px;
    transition: transform var(--timing) ease;
  }
  .form:focus-within {
    border-radius: var(--after-border-radius);
  }
  input:focus {
    outline: none;
  }
  .form:focus-within:before {
    transform: scale(1);
  }
  .reset {
    border: none;
    background: none;
    opacity: 0;
    visibility: hidden;
  }
  input:not(:placeholder-shown) ~ .reset {
    opacity: 1;
    visibility: visible;
  }
  .form svg {
    width: 17px;
    margin-top: 3px;
  }
`;

export default Input;
