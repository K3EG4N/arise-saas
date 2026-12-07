import { useEffect, useState } from "react";
import { useApiRequest } from "../useApiRequest";
import { CountryService } from "@/services/CountryService";
import type { ICountryOption } from "@/interfaces/country/ICountry";

export const useCountryOptions = () => {
  const { execute } = useApiRequest();
  const [countryOptions, setCountryOptions] = useState<ICountryOption[]>([]);

  useEffect(() => {
    getAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getAll = async () => {
    const response = await execute(() => CountryService.GetAllCountries());

    if (response?.isSuccess) {
      setCountryOptions(
        response.value?.map((country) => ({
          value: country.countryId,
          label: country.name,
          isoCode: country.code,
          phoneCode: country.phoneCode,
        })) ?? [],
      );
    }
  };

  return { countryOptions, getAll };
};
