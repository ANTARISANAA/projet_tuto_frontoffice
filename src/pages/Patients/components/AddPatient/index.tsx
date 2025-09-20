import { createModal } from '../../../../core/modals';
import i18n from '../../../../i18n';
import { addPatientProducer } from '../../data/producers';
import { messages } from '../../messages';
import PatientForm from '../PatientForm';

export default function AddNewPatient() {
  return <PatientForm producer={addPatientProducer} />;
}

export const AddPatientModal = createModal({
  key: 'new-patient',
  title: i18n.t(messages.addPatient),
  element: <AddNewPatient />,
  size: 'large',
});
