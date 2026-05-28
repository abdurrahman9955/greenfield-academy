
import { Modal } from "../../locationsAndSubjects/Modal";

export const TeacherModal = ({ teacher, isOpen, onClose }: any) => {
  if (!teacher) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Teacher Profile">

      <div className="space-y-4 text-sm">

        <div>
          <h3 className="font-semibold text-lg">{teacher.fullName}</h3>
          <p>{teacher.email}</p>
          <p>{teacher.phone}</p>
        </div>

        <div>
          <p><b>Branch:</b> {teacher.branch}</p>
          <p><b>Level:</b> {teacher.level}</p>
          <p><b>Class:</b> {teacher.assignedClass}</p>
        </div>

        <div>
          <p><b>Subject:</b> {teacher.subject}</p>
          <p><b>Qualifications:</b> {teacher.qualifications.join(', ')}</p>
        </div>

        <div>
          <p><b>State:</b> {teacher.stateOfOrigin}</p>
          <p><b>Status:</b> {teacher.status}</p>
        </div>

      </div>

    </Modal>
  );
};