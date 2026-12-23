import Tarjeta from "./components/Tarjeta";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8">
      <h1 className="mb-4 text-4xl font-bold text-red-500">
        Hola React 👋
      </h1>

      <Tarjeta titulo="Primera tarjeta" texto="Este texto viene por props." />
      <Tarjeta titulo="Segunda tarjeta" texto="Mismo componente, otros datos." />
      <Tarjeta titulo="Tercera tarjeta" texto="Reutilizar componentes es la base de React." />
    </main>
  );
}