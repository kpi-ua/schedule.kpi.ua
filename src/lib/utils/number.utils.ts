const pluralRules = new Intl.PluralRules('uk');

export const pluralizeDays = (value: number) => {
  switch (pluralRules.select(value)) {
    case 'one':
      return 'день';
    case 'few':
      return 'дні';
    default:
      return 'днів';
  }
};
