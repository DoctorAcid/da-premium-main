"use client";

import React from "react";
import Header from "./header/Header";
import { AppProvider } from "@/hooks/use-app-context";

type WrapperProps = {
  children?: React.ReactNode;
};

const Wrapper = ({ children }: WrapperProps) => {
  return (
    <>
      <AppProvider>
        <Header />
        {children}
      </AppProvider>
    </>
  );
};

export default Wrapper;
