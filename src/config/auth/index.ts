import { useAsync } from 'react-async-states';
import { authSource } from './source';

export function useIsAuthenticated(): boolean {
  const { data: authenticated } = useAsync(authSource);

  return !!authenticated;
}
