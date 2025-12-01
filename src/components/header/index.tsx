import { JSX } from "react";
import * as S from "./styles";

export function Header(): JSX.Element {
  return (
    <S.Header>
      <h1>🎄 Magia do Natal 🎄</h1>
      <p>
        Descubra a história, tradições e alegria da época mais festiva do ano
      </p>
    </S.Header>
  );
}
