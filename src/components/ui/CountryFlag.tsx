interface ICountryFlag {
  isoCode: string;
}

export const CountryFlag = ({ isoCode }: ICountryFlag) => {
  const code = isoCode.toLowerCase();

  return (
    <img
      src={`https://flagcdn.com/w20/${code}.png`}
      srcSet={`https://flagcdn.com/w40/${code}.png 2x`}
      width={20}
      height={15}
      loading="lazy"
      alt=""
      className="inline-block shrink-0 rounded-xs object-cover"
    />
  );
};
