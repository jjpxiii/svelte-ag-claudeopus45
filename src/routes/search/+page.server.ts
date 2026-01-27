import type { PageServerLoad } from "./$types";
import { searchCharacters, fetchAllCharacters } from "$lib/services/simpsons-api";

export const load: PageServerLoad = async ({ url }) => {
  const query = url.searchParams.get("q") || "";

  return {
    query,
  };
};
