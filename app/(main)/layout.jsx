import React from "react";
import Reveal from "@/components/reveal";
import { checkUser } from "@/lib/checkUser";

const MainLayout = async ({ children }) => {
  await checkUser();
  return (
    <div className="container mx-auto mt-24 mb-20 px-4">
      <Reveal y={16} duration={0.8}>
        {children}
      </Reveal>
    </div>
  );
};

export default MainLayout;
