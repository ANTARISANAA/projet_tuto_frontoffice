import { createModal, useModalParams } from '../../../../core/modals';
import i18n from '../../../../i18n';
import { editPatientProducer } from '../../data/producers';
import { messages } from '../../messages';
import type { PatientFormValues } from '../../types';
import PatientForm from '../PatientForm';

export default function EditPatient() {
  const params = useModalParams<{ patient: PatientFormValues }>();

  return (
    <PatientForm
      producer={editPatientProducer}
      initialValues={params.patient}
    />
  );
}

export const EditPatientModal = createModal({
  key: 'edit-patient',
  title: i18n.t(messages.editPatient),
  element: <EditPatient />,
  size: 'large',
});
