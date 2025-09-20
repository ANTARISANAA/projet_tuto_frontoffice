import { LoadingPage } from '../../core/components/Loading';
import loadable from '../../utils/loadable';

export default loadable(() => import('./BillingDetailsPage'), {
  fallback: <LoadingPage />,
});
