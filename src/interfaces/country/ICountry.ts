export interface ICountry {
  countryId: string;
  name: string;
  code: string;
  phoneCode?: string;
}

export interface ICountryOption {
  value: string;
  label: string;
  isoCode: string;
  phoneCode?: string;
}
