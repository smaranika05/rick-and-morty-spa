import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from '@tanstack/react-router';
import { queryKeys, fetchCharacter } from '../api';

export function CharacterDetails() {
  const params = useParams({ from: '/character/:id' });
  const id = params.id;

  const { data: character, error, isLoading, refetch } = useQuery({
    queryKey: queryKeys.character(id),
    queryFn: () => fetchCharacter(id!),
    enabled: Boolean(id),
  });
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold">Character details</h2>
        <div className="flex gap-2">
          <Link to="/" className="px-3 py-1 border rounded text-sm">Back</Link>
          <button onClick={() => refetch()} className="px-3 py-1 border rounded text-sm">Refresh</button>
        </div>
      </div>

      {isLoading ? <div>Loading…</div> : error ? <div className="text-red-600">Failed to load character.</div> : character && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div><img src={character.image} alt={character.name} className="w-full rounded" /></div>
          <div className="col-span-2">
            <h3 className="text-2xl font-bold mb-2">{character.name}</h3>
            <dl className="grid grid-cols-2 gap-2">
              <dt>Status</dt><dd>{character.status}</dd>
              <dt>Species</dt><dd>{character.species}</dd>
              <dt>Gender</dt><dd>{character.gender}</dd>
              <dt>Origin</dt><dd>{character.origin?.name}</dd>
              <dt>Location</dt><dd>{character.location?.name}</dd>
              <dt>Created</dt><dd>{new Date(character.created).toLocaleString()}</dd>
            </dl>
          </div>
        </div>
      )}
    </div>
  );
}
