import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919391031919?text=Hello Rahul Motors, I am interested in a vehicle."
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 bg-green-500 hover:bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg z-50 transition duration-300 hover:scale-110"
    >
      <FaWhatsapp size={22} />
    </a>
  );
}