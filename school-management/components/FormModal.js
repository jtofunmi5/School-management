"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import {
  deleteAnnouncement,
  deleteAssignment,
  deleteAttendance,
  deleteClass,
  deleteEvent,
  deleteExam,
  deleteLesson,
  deleteParent,
  deleteResult,
  deleteStudent,
  deleteSubject,
  deleteTeacher,
} from "@/lib/actions";

const TeacherForm = dynamic(() => import("./forms/TeacherForm"), {
  loading: () => <p className="p-4 text-sm text-gray-500">Loading...</p>,
});
const StudentForm = dynamic(() => import("./forms/StudentForm"), {
  loading: () => <p className="p-4 text-sm text-gray-500">Loading...</p>,
});
const SubjectForm = dynamic(() => import("./forms/SubjectForm"), {
  loading: () => <p className="p-4 text-sm text-gray-500">Loading...</p>,
});
const ClassForm = dynamic(() => import("./forms/ClassForm"), {
  loading: () => <p className="p-4 text-sm text-gray-500">Loading...</p>,
});
const ParentForm = dynamic(() => import("./forms/ParentForm"), {
  loading: () => <p className="p-4 text-sm text-gray-500">Loading...</p>,
});
const EventForm = dynamic(() => import("./forms/EventForm"), {
  loading: () => <p className="p-4 text-sm text-gray-500">Loading...</p>,
});
const AnnouncementForm = dynamic(() => import("./forms/AnnouncementForm"), {
  loading: () => <p className="p-4 text-sm text-gray-500">Loading...</p>,
});
const ExamForm = dynamic(() => import("./forms/ExamForm"), {
  loading: () => <p className="p-4 text-sm text-gray-500">Loading...</p>,
});
const AssignmentForm = dynamic(() => import("./forms/AssignmentForm"), {
  loading: () => <p className="p-4 text-sm text-gray-500">Loading...</p>,
});
const LessonForm = dynamic(() => import("./forms/LessonForm"), {
  loading: () => <p className="p-4 text-sm text-gray-500">Loading...</p>,
});
const ResultForm = dynamic(() => import("./forms/ResultForm"), {
  loading: () => <p className="p-4 text-sm text-gray-500">Loading...</p>,
});
const AttendanceForm = dynamic(() => import("./forms/AttendanceForm"), {
  loading: () => <p className="p-4 text-sm text-gray-500">Loading...</p>,
});

const deleteActionMap = {
  teacher: deleteTeacher,
  student: deleteStudent,
  subject: deleteSubject,
  class: deleteClass,
  parent: deleteParent,
  event: deleteEvent,
  announcement: deleteAnnouncement,
  exam: deleteExam,
  assignment: deleteAssignment,
  lesson: deleteLesson,
  result: deleteResult,
  attendance: deleteAttendance,
};

const forms = {
  teacher: (type, data, setOpen) => (
    <TeacherForm type={type} data={data} setOpen={setOpen} />
  ),
  student: (type, data, setOpen) => (
    <StudentForm type={type} data={data} setOpen={setOpen} />
  ),
  subject: (type, data, setOpen) => (
    <SubjectForm type={type} data={data} setOpen={setOpen} />
  ),
  class: (type, data, setOpen) => (
    <ClassForm type={type} data={data} setOpen={setOpen} />
  ),
  parent: (type, data, setOpen) => (
    <ParentForm type={type} data={data} setOpen={setOpen} />
  ),
  event: (type, data, setOpen) => (
    <EventForm type={type} data={data} setOpen={setOpen} />
  ),
  announcement: (type, data, setOpen) => (
    <AnnouncementForm type={type} data={data} setOpen={setOpen} />
  ),
  exam: (type, data, setOpen) => (
    <ExamForm type={type} data={data} setOpen={setOpen} />
  ),
  assignment: (type, data, setOpen) => (
    <AssignmentForm type={type} data={data} setOpen={setOpen} />
  ),
  lesson: (type, data, setOpen) => (
    <LessonForm type={type} data={data} setOpen={setOpen} />
  ),
  result: (type, data, setOpen) => (
    <ResultForm type={type} data={data} setOpen={setOpen} />
  ),
  attendance: (type, data, setOpen) => (
    <AttendanceForm type={type} data={data} setOpen={setOpen} />
  ),
};

const FormModal = ({ table, type, data, id }) => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  const size = type === "create" ? "w-8 h-8" : "w-7 h-7";
  const bgColor =
    type === "create"
      ? "bg-yellow-300"
      : type === "update"
      ? "bg-sky-200"
      : "bg-purple-200";

  const handleDelete = (e) => {
    e.preventDefault();
    setError("");

    const action = deleteActionMap[table];
    if (!action) {
      setError(`Delete action is not wired up for "${table}" yet.`);
      return;
    }

    startTransition(async () => {
      const result = await action(id);
      if (result?.success) {
        setOpen(false);
        router.refresh();
      } else {
        setError(result?.message || "Failed to delete record.");
      }
    });
  };

  const renderFormContent = () => {
    if (type === "delete" && id) {
      return (
        <form onSubmit={handleDelete} className="p-4 flex flex-col gap-4">
          <span className="text-center font-medium">
            All data will be lost. Are you sure you want to delete this {table}?
          </span>
          {error && (
            <p className="text-center text-xs text-red-500">{error}</p>
          )}
          <button
            type="submit"
            disabled={isPending}
            className="bg-red-700 text-white py-2 px-4 rounded-md border-none w-max self-center cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPending ? "Deleting..." : "Delete"}
          </button>
        </form>
      );
    }

    if (type === "create" || type === "update") {
      return forms[table]
        ? forms[table](type, data, setOpen)
        : "Form not found!";
    }

    return "Form not found!";
  };

  return (
    <>
      <button
        type="button"
        className={`${size} flex items-center justify-center rounded-full cursor-pointer ${bgColor}`}
        onClick={() => {
          setError("");
          setOpen(true);
        }}
      >
        <Image
          src={`/${type}.png`}
          alt={`${type} action`}
          width={16}
          height={16}
        />
      </button>

      {open && (
        <div className="w-screen h-screen fixed left-0 top-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-md relative w-full md:w-[70%] lg:w-[60%] xl:w-[50%] 2xl:w-[40%] max-h-[90vh] overflow-y-auto">
            {renderFormContent()}
            <button
              type="button"
              className="absolute top-4 right-4 cursor-pointer"
              onClick={() => setOpen(false)}
              aria-label="Close modal"
            >
              <Image src="/close.png" alt="Close" width={14} height={14} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default FormModal;
