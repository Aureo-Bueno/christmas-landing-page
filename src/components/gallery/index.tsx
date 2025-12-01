import { JSX } from "react";
import * as S from "./styles";

export function Gallery(): JSX.Element {
  return (
    <S.GallerySection>
      <h2>✨ Símbolos e Tradições ✨</h2>
      <S.GalleryGrid>
        <S.GalleryItem>
          <span className="emoji">🎄</span>
          <h4>Árvore de Natal</h4>
          <p>Símbolo de vida e renovação, decorada com luzes e enfeites</p>
        </S.GalleryItem>

        <S.GalleryItem>
          <span className="emoji">🕯️</span>
          <h4>Velas e Luzes</h4>
          <p>Representam esperança, paz e a volta da luz após a escuridão</p>
        </S.GalleryItem>

        <S.GalleryItem>
          <span className="emoji">🔔</span>
          <h4>Sinos de Natal</h4>
          <p>Trazem alegria, celebração e marcam a chegada da época festiva</p>
        </S.GalleryItem>

        <S.GalleryItem>
          <span className="emoji">🎅</span>
          <h4>Papai Noel</h4>
          <p>Traz esperança e magia, recompensando a bondade das crianças</p>
        </S.GalleryItem>

        <S.GalleryItem>
          <span className="emoji">⛄</span>
          <h4>Boneco de Neve</h4>
          <p>Representa diversão, infância e momentos únicos em família</p>
        </S.GalleryItem>

        <S.GalleryItem>
          <span className="emoji">🎁</span>
          <h4>Presentes</h4>
          <p>
            Expressão de amor, generosidade e compartilhamento com quem amamos
          </p>
        </S.GalleryItem>
      </S.GalleryGrid>
    </S.GallerySection>
  );
}
