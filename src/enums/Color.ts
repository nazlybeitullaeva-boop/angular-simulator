export enum Color {
  Red,
  Green,
  Blue,
}

export function isColor(color: number): color is Color {
  return color === Color.Red || color === Color.Green || color === Color.Blue;
}
