import React from "react";

const Section = (props) => {
  const { children } = props;
  return (
    <div className="design-section h-screen w-screen max-w-screen-2xl mx-auto flex flex-col lg:flex-row items-start justify-between">
      {children}
    </div>
  );
};

export default Section;
