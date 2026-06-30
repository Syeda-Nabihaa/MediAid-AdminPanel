import React from "react";
import styled from "styled-components";

export const Input = ({ placeholder, type, register, name, options, id }) => {
  return (
    <StyledWrapper>
      <input
        readOnly={!!id}
        className="input"
        placeholder={placeholder}
        type={type}
        {...(register ? register(name, options) : {})}
      />
    </StyledWrapper>
  );
};
export const TextArea = ({
  placeholder,
  register,
  name,
  options,
  id,
  rows = 5,
}) => {
  return (
    <StyledWrapper>
      <textarea
        readOnly={!!id}
        rows={rows}
        className="textarea"
        placeholder={placeholder}
        {...(register ? register(name, options) : {})}
      />
    </StyledWrapper>
  );
};;

export const FileInput = ({ register, name }) => {
  return (
    <StyledWrapper>
      <input className="input" type="file" {...register(name)} />
    </StyledWrapper>
  );
};
export const Select = ({
  register,
  name,
  options,
  children,
  id,
}) => {
  return (
    <StyledWrapper>
      <select
        disabled={!!id}
        className="select"
        {...(register ? register(name, options) : {})}
      >
        {children}
      </select>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .input {
    border: 2px solid transparent;
    width: 100%;
    height: 2.5em;
    padding: 0 0.8em;
    outline: none;
    background-color: #f9fafb;
    border-radius: 10px;
    transition: all 0.3s ease;
    color: #111827;
  }

  .textarea {
    border: 2px solid transparent;
    width: 100%;
    min-height: 120px;
    padding: 0.8em;
    outline: none;
    background-color: #f9fafb;
    border-radius: 10px;
    transition: all 0.3s ease;
    color: #111827;
    resize: vertical;
    font-family: inherit;
  }

  .input::placeholder,
  .textarea::placeholder {
    color: #9ca3af;
  }

  .input:hover,
  .input:focus,
  .textarea:hover,
  .textarea:focus {
    border: 2px solid #4a9dec;
    box-shadow: 0 0 0 7px rgba(74, 157, 236, 0.2);
    background-color: #ffffff;
  }

  .input:read-only,
  .textarea:read-only {
    background-color: #f3f4f6;
    cursor: not-allowed;
  }
    .select {
  border: 2px solid transparent;
  width: 100%;
  height: 2.5em;
  padding: 0 0.8em;
  outline: none;
  background-color: #f9fafb;
  border-radius: 10px;
  transition: all 0.3s ease;
  color: #111827;
  cursor: pointer;
}

.select:hover,
.select:focus {
  border: 2px solid #4a9dec;
  box-shadow: 0 0 0 7px rgba(74, 157, 236, 0.2);
  background-color: #ffffff;
}

.select:disabled {
  background-color: #f3f4f6;
  cursor: not-allowed;
}
`;