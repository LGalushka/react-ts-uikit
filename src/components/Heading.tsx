import type { JSX } from "react";

type HeadingProps = {
  text: string;
  level: number;
}

const Heading = ({ text, level}: HeadingProps) => {
  const Tag = `h${level}` as keyof JSX.IntrinsicElements;
  return (<Tag>{text}</Tag>)
}

export default Heading;




