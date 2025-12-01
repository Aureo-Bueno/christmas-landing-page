import { JSX } from "react";
import * as S from "./styles";

export function About(): JSX.Element {
  return (
    <S.SectionGrid>
      <S.Card>
        <h3>
          <span>📖</span>
          Origem do Natal
        </h3>
        <p>
          O Natal é celebrado no dia 25 de dezembro, marcando o nascimento de
          Jesus Cristo. A tradição cristã combina-se com costumes pagãos de
          celebração do solstício de inverno, criando a festa única que
          conhecemos hoje.
        </p>
      </S.Card>

      <S.Card>
        <h3>
          <span>✨</span>
          Significado Espiritual
        </h3>
        <p>
          Além do aspecto religioso, o Natal representa renascimento, renovação
          de esperanças e a importância dos valores fundamentais: família,
          amizade, generosidade e paz no mundo.
        </p>
      </S.Card>

      <S.Card>
        <h3>
          <span>🎅</span>
          Papai Noel e Símbolos
        </h3>
        <p>
          A figura do Papai Noel, a árvore de Natal e as cores vermelha e verde
          tornaram-se símbolos universais dessa celebração. Cada elemento
          carrega significado especial na tradição festiva.
        </p>
      </S.Card>

      <S.Card>
        <h3>
          <span>🎁</span>
          Tradição de Presentes
        </h3>
        <p>
          Trocar presentes simboliza a generosidade e o amor entre as pessoas. O
          Natal nos lembra da importância de expressar carinho e cuidado com
          aqueles que amamos.
        </p>
      </S.Card>
    </S.SectionGrid>
  );
}
