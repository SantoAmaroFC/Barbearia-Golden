interface ButtonProps {
  text?: string;
  backgroundColor?: string;
  textColor: string;
  fontSize: string;
  link?: string;
  isBorder?: boolean;
  border?: string;
}

export default function Button({
  text,
  backgroundColor,
  textColor,
  fontSize,
  link,
  isBorder,
  border,
}: ButtonProps) {
  return (
    <a
      href={link || "#"}
      className={`hidden md:inline-flex items-center justify-center ${isBorder ? border : ""} ${backgroundColor} ${textColor} ${fontSize} font-semibold py-3 px-7 rounded-full transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110`}
    >
      {text}
    </a>
  );
}
