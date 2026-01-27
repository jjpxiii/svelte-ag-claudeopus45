import type { PageServerLoad } from "./$types";
import { getRandomCharacter, fetchAllCharacters } from "$lib/services/simpsons-api";

export const load: PageServerLoad = async () => {
  const randomCharacter = await getRandomCharacter();

  return {
    randomCharacter,
  };
};
