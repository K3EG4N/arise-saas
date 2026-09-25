import { httpClient } from "./api/axiosInstance";
import type { IResult } from "@/interfaces/IRequest";
import type { ICountry } from "@/interfaces/country/ICountry";

const GetAllCountries = async () => {
  const response = await httpClient.get<IResult<ICountry[]>>("/country");
  return response.data;
};

export const CountryService = {
  GetAllCountries,
};
