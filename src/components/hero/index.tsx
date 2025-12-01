import { JSX } from "react";
import * as S from "./styles";

export function Hero(): JSX.Element {
  return (
    <S.HeroSection>
      <h2>Bem-vindo ao Mundo do Natal</h2>
      <p>
        O Natal é a celebração de amor, paz e esperança. Uma época em que as
        famílias se unem, as luzes brilham mais intensamente e o espírito de
        bondade toca cada coração.
      </p>
    </S.HeroSection>
  );
}
