interface Props {
  nombre: string;
}

function Saluda1({ nombre }: Props) {
  return <div>Hola! {nombre}</div>;
}

const Saluda2 = ({ nombre }: Props) => <div>Hola2{nombre}!</div>;

export default function Ejemplo02() {
  return (
    <>
      <Saluda1 nombre="Ana" />
      <Saluda2 nombre="Pedro" />
    </>
  );
}