import { JSX, PropsWithChildren } from "react";
import * as S from "./styles";

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface ContainerProps {}

export function Container({
  children,
}: PropsWithChildren<ContainerProps>): JSX.Element {
  return <S.Container>{children}</S.Container>;
}
