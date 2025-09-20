import { createModal, useModalParams } from '../../../../core/modals';
import i18n from '../../../../i18n';
import { messages } from '../../messages';
import type { PatientFormValues } from '../../types';
import PatientForm from '../PatientForm';

export default function ViewPatientDetails() {
  const params = useModalParams<{ patient: PatientFormValues }>();

  return <PatientForm initialValues={params.patient} isViewMode />;
}

export const ViewPatientModal = createModal({
  key: 'view-patient',
  title: i18n.t(messages.viewDetails),
  element: <ViewPatientDetails />,
  size: 'large',
});
