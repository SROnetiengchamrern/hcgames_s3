import { useDesign } from '../designs/DesignContext';
import { titleFor } from '../designs/load';
import { LobbyFrame } from '../designs/lobby/LobbyFrame';

export function Category({ id }) {
  const { design } = useDesign();
  const Title = titleFor(design.id);
  return <LobbyFrame id={id} Title={Title} />;
}
