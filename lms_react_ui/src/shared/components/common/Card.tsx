import "./Card.css"

interface CardProps {
  title: string;
}

export default function Card (props: React.PropsWithChildren<CardProps>) {
  return (
    <div className="card">
      <h2>{props.title}</h2>
      <div>{props.children}</div>
    </div>
  );
}
