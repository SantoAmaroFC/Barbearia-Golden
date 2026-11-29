import { useState, type FormEvent } from "react";
import { FaMapMarkerAlt, FaClock, FaWhatsapp } from "react-icons/fa";

export default function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Corte masculino");
  const [message, setMessage] = useState("");

  function sendMessage(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const text = `Olá! Meu nome é ${name}. Gostaria de agendar: ${service}. Telefone: ${phone}. ${message}`;
    // Substitua o número abaixo pelo WhatsApp oficial da barbearia (formato: 55 + DDD + número).
    const whatsappNumber = "5500000000000";
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="contato" className="mx-5 my-20 flex flex-col overflow-hidden rounded-3xl border border-[#3c3933] bg-[#1a1a17] md:mx-20 md:my-28 md:flex-row">
      <div className="w-full bg-[#282319] px-8 py-10 md:max-w-md md:px-10">
        <p className="w-fit rounded-full bg-white/10 px-4 py-2 text-xs text-[#d8bb7c]">Vamos conversar</p>
        <h2 className="my-5 max-w-xs font-display text-3xl font-extrabold text-[#f5f0e6]">Seu próximo visual começa aqui.</h2>
        <p className="mb-10 leading-7 text-[#aaa49a]">Entre em contato para consultar horários e agendar seu atendimento na BARBEARIA GOLDEN.</p>
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-3"><span className="rounded-lg bg-white/10 p-3"><FaWhatsapp color="#c9a45c" /></span><p className="text-sm text-[#f5f0e6]">Agendamento pelo WhatsApp</p></div>
          <div className="flex items-center gap-3"><span className="rounded-lg bg-white/10 p-3"><FaMapMarkerAlt color="#c9a45c" /></span><p className="text-sm text-[#f5f0e6]">Endereço a definir</p></div>
          <div className="flex items-center gap-3"><span className="rounded-lg bg-white/10 p-3"><FaClock color="#c9a45c" /></span><p className="text-sm text-[#f5f0e6]">Consulte nossos horários</p></div>
        </div>
      </div>
      <div className="flex-1 p-8 md:p-10">
        <form onSubmit={sendMessage} className="flex flex-col gap-5">
          <div><label htmlFor="name" className="mb-2 block text-sm font-medium text-[#f5f0e6]">Nome</label><input id="name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Seu nome completo" className="w-full rounded-lg border border-[#454137] bg-[#111110] p-3 text-[#f5f0e6] outline-none focus:border-[#c9a45c]" /></div>
          <div><label htmlFor="phone" className="mb-2 block text-sm font-medium text-[#f5f0e6]">Telefone</label><input id="phone" required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="(00) 00000-0000" className="w-full rounded-lg border border-[#454137] bg-[#111110] p-3 text-[#f5f0e6] outline-none focus:border-[#c9a45c]" /></div>
          <div><label htmlFor="service" className="mb-2 block text-sm font-medium text-[#f5f0e6]">Serviço desejado</label><select id="service" value={service} onChange={(e) => setService(e.target.value)} className="w-full rounded-lg border border-[#454137] bg-[#111110] p-3 text-[#f5f0e6] outline-none focus:border-[#c9a45c]"><option>Corte masculino</option><option>Barba</option><option>Cabelo + barba</option><option>Acabamento</option><option>Sobrancelha</option></select></div>
          <div><label htmlFor="message" className="mb-2 block text-sm font-medium text-[#f5f0e6]">Mensagem (opcional)</label><textarea id="message" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tem algum horário em mente?" className="w-full resize-none rounded-lg border border-[#454137] bg-[#111110] p-3 text-[#f5f0e6] outline-none focus:border-[#c9a45c]" /></div>
          <button type="submit" className="w-full rounded-full bg-[#c9a45c] py-3 font-bold text-[#171510] transition hover:brightness-110">Enviar pelo WhatsApp</button>
          <p className="text-xs text-[#8f897f]">Antes de publicar, configure o número oficial do WhatsApp no arquivo Contact.</p>
        </form>
      </div>
    </section>
  );
}
