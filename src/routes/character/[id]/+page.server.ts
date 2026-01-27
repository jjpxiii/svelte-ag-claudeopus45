import type { PageServerLoad } from "./$types";
import { fetchCharacterById } from "$lib/services/simpsons-api";
import { error } from "@sveltejs/kit";

export const load: PageServerLoad = async ({ params }) => {
  const id = parseInt(params.id, 10);

  if (isNaN(id)) {
    throw error(400, "Invalid character ID");
  }

  try {
    const character = await fetchCharacterById(id);
    return { character };
  } catch {
    throw error(404, "Character not found");
  }
};
