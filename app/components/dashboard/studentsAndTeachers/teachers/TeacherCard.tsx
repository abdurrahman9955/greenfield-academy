
import { UserCircle } from "lucide-react";
import { Badge } from "../../locationsAndSubjects/Badge";
import { Card } from "../../locationsAndSubjects/Card";

export const TeacherCard = ({ teacher, onView }: any) => {
  const age =
    new Date().getFullYear() -
    new Date(teacher.dateOfBirth).getFullYear();

  return (
    <Card hover className="p-5 flex flex-col gap-4">

      <div className="flex items-center gap-4">
        {teacher.image ? (
          <img src={teacher.image} className="w-14 h-14 rounded-full" />
        ) : (
          <UserCircle className="w-14 h-14 text-zinc-400" />
        )}

        <div>
          <h3 className="font-semibold text-lg">{teacher.fullName}</h3>
          <p className="text-sm text-zinc-500">{age} yrs • {teacher.gender}</p>
        </div>
      </div>

      <div className="text-sm text-zinc-500">
        {teacher.branch} • {teacher.level}
      </div>

      <div className="text-sm font-medium">
        {teacher.assignedClass}
      </div>

      <div className="flex gap-2 flex-wrap">
        <Badge variant="outline">{teacher.qualifications}</Badge>
        {teacher.role && <Badge variant="primary">{teacher.role}</Badge>}
      </div>

    <div className="flex justify-between">
      <Badge
       className="h-8 w-[55px] mt-2"
        variant={
          teacher.status === 'Active'
            ? 'success'
            : teacher.status === 'Dismissed'
              ? 'danger'
              : 'warning'
        }
      >
        {teacher.status}
      </Badge>

      <button onClick={onView} className="text-emerald-100 bg-green-700 py-1.5 px-4 rounded-2xl text-sm mt-2">
        View Details →
      </button>
    </div>

    </Card>
  );
};