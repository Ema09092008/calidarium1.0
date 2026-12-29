/* Ricerca nel menu per nome o ingrediente, senza distinguere maiuscole e minuscole. */
export function matchesMenu(item: { name: string; ingredients: string }, query: string) {
  return `${item.name} ${item.ingredients}`
    .toLocaleLowerCase("it")
    .includes(query.trim().toLocaleLowerCase("it"));
}
