import { LoadingPage } from '../../core/components/Loading';
import loadable from '../../utils/loadable';

export default loadable(() => import('./PatientsPage'), {
  fallback: <LoadingPage />,
});
