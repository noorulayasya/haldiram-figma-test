import React from "react";

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

type HeadingProps = React.HTMLAttributes<HTMLHeadingElement> & {
  level?: HeadingLevel;
  children: React.ReactNode;
};

const Heading: React.FC<HeadingProps> = ({
  level = 2,
  children,
  className = "",
  ...rest
}) => {
  const Tag: React.ElementType = `h${level}`;

  return (
    <Tag className={className} {...rest}>
      {children}
    </Tag>
  );
};

export default Heading;
