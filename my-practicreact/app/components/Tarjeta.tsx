type TarjetaProps = {
  titulo: string;
  texto: string;
};

export default function Tarjeta({ titulo, texto }: TarjetaProps) {
  return (
    <div className="rounded-lg border border-gray-700 bg-gray-900 p-4 shadow">
      <h2 className="text-xl font-bold text-blue-400">{titulo}</h2>
      <p className="mt-2 text-gray-300">{texto}</p>
    </div>
  );
}