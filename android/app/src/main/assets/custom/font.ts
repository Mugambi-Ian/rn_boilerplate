export const font_select = (family: FontFamily, weight: FontWeight) => {
  function configure(fontFamily: string) {
    return { fontFamily };
  }
  switch (weight) {
    case '100':
      return configure(`${family}-Thin`);
    case '200':
      return configure(`${family}-ExtraLight`);
    case '300':
      return configure(`${family}-Light`);
    case '400':
      return configure(`${family}-Regular`);
    case '500':
      return configure(`${family}-Medium`);
    case '600':
      return configure(`${family}-SemiBold`);
    case '700':
      return configure(`${family}-Bold`);
    case '800':
      return configure(`${family}-ExtraBold`);
    case '900':
      return configure(`${family}-Black`);
    default:
      return { fontFamily: undefined };
  }
};

export type FontWeight = '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900';
export type FontFamily = 'Poppins';
