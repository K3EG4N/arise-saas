import { useEffect, useState } from "react";
import { useApiRequest } from "../useApiRequest";
import { CountryService } from "@/services/CountryService";
import type { ISelect } from "@/interfaces/ISelectOptions";

export const useCountryOptions = () => {
  const { execute } = useApiRequest();
  const [countryOptions, setCountryOptions] = useState<ISelect[]>([]);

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
          label: `${country.name} - (${country.code})`,
          description: country.phoneCode,
        })) ?? [],
      );
    }
  };

  return { countryOptions, getAll };
};
