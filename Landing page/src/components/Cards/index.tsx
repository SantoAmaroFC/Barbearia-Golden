import type { ReactElement } from "react";

interface CardProps {
  title: string;
  description: string;
  icon: ReactElement;
  fundo?: string;
}

export default function Card({ title, description, icon, fundo }: CardProps) {
  return (
    <article className="rounded-2xl border border-[#3c3933] bg-[#171715] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#c9a45c]">
      <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${fundo}`}>
        {icon}
      </div>
      <h3 className="mt-6 text-xl font-bold text-[#f5f0e6]">{title}</h3>
      <p className="mt-3 leading-7 text-[#aaa49a]">{description}</p>
    </article>
  );
}
