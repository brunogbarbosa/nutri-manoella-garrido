import { LeafIcon } from "./icons";

function ValuesGroup() {
  return (
    <div className="values-group">
      <span>EMAGRECER SEM CORTAR TUDO</span><LeafIcon />
      <span>EQUILÍBRIO NA ROTINA</span><LeafIcon />
      <span>PRESENCIAL EM BELÉM · ONLINE</span><LeafIcon />
    </div>
  );
}

export function ValuesMarquee() {
  return (
    <div className="values-strip" aria-hidden="true" data-motion-zone>
      <div className="values-track" aria-hidden="true">
        <ValuesGroup />
        <ValuesGroup />
      </div>
    </div>
  );
}
