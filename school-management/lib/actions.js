"use server";

import crypto from "crypto";
import { revalidatePath } from "next/cache";
import { auth } from "@clerk/nextjs/server";
import prisma from "./prisma";
import {
  announcementSchema,
  assignmentSchema,
  attendanceSchema,
  classSchema,
  eventSchema,
  examSchema,
  lessonSchema,
  parentSchema,
  resultSchema,
  studentSchema,
  subjectSchema,
  teacherSchema,
} from "./formValidationSchemas";

async function requireAdmin() {
  const { sessionClaims } = await auth();
  const role = sessionClaims?.metadata?.role;
  return role === "admin";
}

async function requireAdminOrTeacher() {
  const { sessionClaims } = await auth();
  const role = sessionClaims?.metadata?.role;
  return role === "admin" || role === "teacher";
}

function getErrorMessage(error, fallback) {
  if (error?.code === "P2002") {
    const target = Array.isArray(error?.meta?.target)
      ? error.meta.target.join(", ")
      : "a unique field";
    return `A record with this ${target} already exists.`;
  }
  if (error?.code === "P2003") {
    return "Referenced record does not exist (or this record is linked to other records).";
  }
  if (error?.code === "P2025") {
    return "Record not found.";
  }
  return fallback;
}

export async function createTeacher(data) {
  try {
    if (!(await requireAdmin())) {
      return { success: false, message: "Only admins can create teachers." };
    }

    const parsed = teacherSchema.safeParse(data);
    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Invalid teacher data.",
      };
    }

    const {
      username,
      name,
      surname,
      email,
      phone,
      address,
      bloodType,
      birthday,
      sex,
      img,
    } = parsed.data;

    await prisma.teacher.create({
      data: {
        id: crypto.randomUUID(),
        username,
        name,
        surname,
        email: email || null,
        phone: phone || null,
        address,
        bloodType,
        birthday,
        sex,
        img: img || null,
      },
    });

    revalidatePath("/list/teachers");
    revalidatePath("/admin");
    return { success: true, message: "Teacher created successfully." };
  } catch (error) {
    console.error("createTeacher error:", error);
    return {
      success: false,
      message: getErrorMessage(error, "Failed to create teacher."),
    };
  }
}

export async function updateTeacher(data) {
  try {
    if (!(await requireAdmin())) {
      return { success: false, message: "Only admins can update teachers." };
    }

    const parsed = teacherSchema.safeParse(data);
    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Invalid teacher data.",
      };
    }

    const {
      id,
      username,
      name,
      surname,
      email,
      phone,
      address,
      bloodType,
      birthday,
      sex,
      img,
    } = parsed.data;

    if (!id) {
      return { success: false, message: "Missing teacher ID." };
    }

    await prisma.teacher.update({
      where: { id },
      data: {
        username,
        name,
        surname,
        email: email || null,
        phone: phone || null,
        address,
        bloodType,
        birthday,
        sex,
        img: img || null,
      },
    });

    revalidatePath("/list/teachers");
    revalidatePath(`/list/teachers/${id}`);
    revalidatePath("/admin");
    return { success: true, message: "Teacher updated successfully." };
  } catch (error) {
    console.error("updateTeacher error:", error);
    return {
      success: false,
      message: getErrorMessage(error, "Failed to update teacher."),
    };
  }
}

export async function deleteTeacher(id) {
  try {
    if (!(await requireAdmin())) {
      return { success: false, message: "Only admins can delete teachers." };
    }

    if (!id || typeof id !== "string") {
      return { success: false, message: "Invalid teacher ID." };
    }

    await prisma.teacher.delete({
      where: { id },
    });

    revalidatePath("/list/teachers");
    revalidatePath("/admin");
    return { success: true, message: "Teacher deleted successfully." };
  } catch (error) {
    console.error("deleteTeacher error:", error);
    return {
      success: false,
      message: getErrorMessage(
        error,
        "Failed to delete teacher. Make sure they are not assigned to lessons or classes."
      ),
    };
  }
}

export async function createStudent(data) {
  try {
    if (!(await requireAdmin())) {
      return { success: false, message: "Only admins can create students." };
    }

    const parsed = studentSchema.safeParse(data);
    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Invalid student data.",
      };
    }

    const {
      username,
      name,
      surname,
      email,
      phone,
      address,
      bloodType,
      birthday,
      sex,
      img,
      parentId,
      classId,
      gradeId,
    } = parsed.data;

    await prisma.student.create({
      data: {
        id: crypto.randomUUID(),
        username,
        name,
        surname,
        email: email || null,
        phone: phone || null,
        address,
        bloodType,
        birthday,
        sex,
        img: img || null,
        parentId,
        classId,
        gradeId,
      },
    });

    revalidatePath("/list/students");
    revalidatePath("/admin");
    return { success: true, message: "Student created successfully." };
  } catch (error) {
    console.error("createStudent error:", error);
    return {
      success: false,
      message: getErrorMessage(error, "Failed to create student."),
    };
  }
}

export async function updateStudent(data) {
  try {
    if (!(await requireAdmin())) {
      return { success: false, message: "Only admins can update students." };
    }

    const parsed = studentSchema.safeParse(data);
    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Invalid student data.",
      };
    }

    const {
      id,
      username,
      name,
      surname,
      email,
      phone,
      address,
      bloodType,
      birthday,
      sex,
      img,
      parentId,
      classId,
      gradeId,
    } = parsed.data;

    if (!id) {
      return { success: false, message: "Missing student ID." };
    }

    await prisma.student.update({
      where: { id },
      data: {
        username,
        name,
        surname,
        email: email || null,
        phone: phone || null,
        address,
        bloodType,
        birthday,
        sex,
        img: img || null,
        parentId,
        classId,
        gradeId,
      },
    });

    revalidatePath("/list/students");
    revalidatePath(`/list/students/${id}`);
    revalidatePath("/admin");
    return { success: true, message: "Student updated successfully." };
  } catch (error) {
    console.error("updateStudent error:", error);
    return {
      success: false,
      message: getErrorMessage(error, "Failed to update student."),
    };
  }
}

export async function deleteStudent(id) {
  try {
    if (!(await requireAdmin())) {
      return { success: false, message: "Only admins can delete students." };
    }

    if (!id || typeof id !== "string") {
      return { success: false, message: "Invalid student ID." };
    }

    await prisma.student.delete({
      where: { id },
    });

    revalidatePath("/list/students");
    revalidatePath("/admin");
    return { success: true, message: "Student deleted successfully." };
  } catch (error) {
    console.error("deleteStudent error:", error);
    return {
      success: false,
      message: getErrorMessage(
        error,
        "Failed to delete student. Make sure they have no linked results or attendance records."
      ),
    };
  }
}

export async function createSubject(data) {
  try {
    if (!(await requireAdmin())) {
      return { success: false, message: "Only admins can create subjects." };
    }

    const parsed = subjectSchema.safeParse(data);
    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Invalid subject data.",
      };
    }

    await prisma.subject.create({
      data: { name: parsed.data.name },
    });

    revalidatePath("/list/subjects");
    return { success: true, message: "Subject created successfully." };
  } catch (error) {
    console.error("createSubject error:", error);
    return {
      success: false,
      message: getErrorMessage(error, "Failed to create subject."),
    };
  }
}

export async function updateSubject(data) {
  try {
    if (!(await requireAdmin())) {
      return { success: false, message: "Only admins can update subjects." };
    }

    const parsed = subjectSchema.safeParse(data);
    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Invalid subject data.",
      };
    }

    if (!parsed.data.id) {
      return { success: false, message: "Missing subject ID." };
    }

    await prisma.subject.update({
      where: { id: parsed.data.id },
      data: { name: parsed.data.name },
    });

    revalidatePath("/list/subjects");
    return { success: true, message: "Subject updated successfully." };
  } catch (error) {
    console.error("updateSubject error:", error);
    return {
      success: false,
      message: getErrorMessage(error, "Failed to update subject."),
    };
  }
}

export async function deleteSubject(id) {
  try {
    if (!(await requireAdmin())) {
      return { success: false, message: "Only admins can delete subjects." };
    }

    const numericId = Number(id);
    if (!Number.isInteger(numericId) || numericId <= 0) {
      return { success: false, message: "Invalid subject ID." };
    }

    await prisma.subject.delete({
      where: { id: numericId },
    });

    revalidatePath("/list/subjects");
    return { success: true, message: "Subject deleted successfully." };
  } catch (error) {
    console.error("deleteSubject error:", error);
    return {
      success: false,
      message: getErrorMessage(
        error,
        "Failed to delete subject. Make sure it is not linked to lessons."
      ),
    };
  }
}

export async function createClass(data) {
  try {
    if (!(await requireAdmin())) {
      return { success: false, message: "Only admins can create classes." };
    }

    const parsed = classSchema.safeParse(data);
    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Invalid class data.",
      };
    }

    const { name, capacity, gradeId, supervisorId } = parsed.data;

    await prisma.class.create({
      data: {
        name,
        capacity,
        gradeId,
        supervisorId: supervisorId || null,
      },
    });

    revalidatePath("/list/classes");
    return { success: true, message: "Class created successfully." };
  } catch (error) {
    console.error("createClass error:", error);
    return {
      success: false,
      message: getErrorMessage(error, "Failed to create class."),
    };
  }
}

export async function updateClass(data) {
  try {
    if (!(await requireAdmin())) {
      return { success: false, message: "Only admins can update classes." };
    }

    const parsed = classSchema.safeParse(data);
    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Invalid class data.",
      };
    }

    const { id, name, capacity, gradeId, supervisorId } = parsed.data;
    if (!id) {
      return { success: false, message: "Missing class ID." };
    }

    await prisma.class.update({
      where: { id },
      data: {
        name,
        capacity,
        gradeId,
        supervisorId: supervisorId || null,
      },
    });

    revalidatePath("/list/classes");
    return { success: true, message: "Class updated successfully." };
  } catch (error) {
    console.error("updateClass error:", error);
    return {
      success: false,
      message: getErrorMessage(error, "Failed to update class."),
    };
  }
}

export async function deleteClass(id) {
  try {
    if (!(await requireAdmin())) {
      return { success: false, message: "Only admins can delete classes." };
    }

    const numericId = Number(id);
    if (!Number.isInteger(numericId) || numericId <= 0) {
      return { success: false, message: "Invalid class ID." };
    }

    await prisma.class.delete({
      where: { id: numericId },
    });

    revalidatePath("/list/classes");
    return { success: true, message: "Class deleted successfully." };
  } catch (error) {
    console.error("deleteClass error:", error);
    return {
      success: false,
      message: getErrorMessage(
        error,
        "Failed to delete class. Make sure it has no linked students or lessons."
      ),
    };
  }
}

export async function createParent(data) {
  try {
    if (!(await requireAdmin())) {
      return { success: false, message: "Only admins can create parents." };
    }

    const parsed = parentSchema.safeParse(data);
    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Invalid parent data.",
      };
    }

    const { username, name, surname, email, phone, address } = parsed.data;

    await prisma.parent.create({
      data: {
        id: crypto.randomUUID(),
        username,
        name,
        surname,
        email: email || null,
        phone,
        address,
      },
    });

    revalidatePath("/list/parent");
    revalidatePath("/admin");
    return { success: true, message: "Parent created successfully." };
  } catch (error) {
    console.error("createParent error:", error);
    return {
      success: false,
      message: getErrorMessage(error, "Failed to create parent."),
    };
  }
}

export async function updateParent(data) {
  try {
    if (!(await requireAdmin())) {
      return { success: false, message: "Only admins can update parents." };
    }

    const parsed = parentSchema.safeParse(data);
    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Invalid parent data.",
      };
    }

    const { id, username, name, surname, email, phone, address } = parsed.data;
    if (!id) {
      return { success: false, message: "Missing parent ID." };
    }

    await prisma.parent.update({
      where: { id },
      data: {
        username,
        name,
        surname,
        email: email || null,
        phone,
        address,
      },
    });

    revalidatePath("/list/parent");
    revalidatePath("/admin");
    return { success: true, message: "Parent updated successfully." };
  } catch (error) {
    console.error("updateParent error:", error);
    return {
      success: false,
      message: getErrorMessage(error, "Failed to update parent."),
    };
  }
}

export async function deleteParent(id) {
  try {
    if (!(await requireAdmin())) {
      return { success: false, message: "Only admins can delete parents." };
    }

    if (!id || typeof id !== "string") {
      return { success: false, message: "Invalid parent ID." };
    }

    await prisma.parent.delete({
      where: { id },
    });

    revalidatePath("/list/parent");
    revalidatePath("/admin");
    return { success: true, message: "Parent deleted successfully." };
  } catch (error) {
    console.error("deleteParent error:", error);
    return {
      success: false,
      message: getErrorMessage(
        error,
        "Failed to delete parent. Make sure they have no linked students."
      ),
    };
  }
}

export async function createEvent(data) {
  try {
    if (!(await requireAdmin())) {
      return { success: false, message: "Only admins can create events." };
    }

    const parsed = eventSchema.safeParse(data);
    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Invalid event data.",
      };
    }

    const { title, description, startTime, endTime, classId } = parsed.data;

    await prisma.event.create({
      data: {
        title,
        description,
        startTime,
        endTime,
        classId: classId ? Number(classId) : null,
      },
    });

    revalidatePath("/list/events");
    revalidatePath("/admin");
    revalidatePath("/student");
    revalidatePath("/teacher");
    revalidatePath("/parent");
    return { success: true, message: "Event created successfully." };
  } catch (error) {
    console.error("createEvent error:", error);
    return {
      success: false,
      message: getErrorMessage(error, "Failed to create event."),
    };
  }
}

export async function updateEvent(data) {
  try {
    if (!(await requireAdmin())) {
      return { success: false, message: "Only admins can update events." };
    }

    const parsed = eventSchema.safeParse(data);
    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Invalid event data.",
      };
    }

    const { id, title, description, startTime, endTime, classId } = parsed.data;
    if (!id) {
      return { success: false, message: "Missing event ID." };
    }

    await prisma.event.update({
      where: { id },
      data: {
        title,
        description,
        startTime,
        endTime,
        classId: classId ? Number(classId) : null,
      },
    });

    revalidatePath("/list/events");
    revalidatePath("/admin");
    revalidatePath("/student");
    revalidatePath("/teacher");
    revalidatePath("/parent");
    return { success: true, message: "Event updated successfully." };
  } catch (error) {
    console.error("updateEvent error:", error);
    return {
      success: false,
      message: getErrorMessage(error, "Failed to update event."),
    };
  }
}

export async function deleteEvent(id) {
  try {
    if (!(await requireAdmin())) {
      return { success: false, message: "Only admins can delete events." };
    }

    const numericId = Number(id);
    if (!Number.isInteger(numericId) || numericId <= 0) {
      return { success: false, message: "Invalid event ID." };
    }

    await prisma.event.delete({
      where: { id: numericId },
    });

    revalidatePath("/list/events");
    revalidatePath("/admin");
    revalidatePath("/student");
    revalidatePath("/teacher");
    revalidatePath("/parent");
    return { success: true, message: "Event deleted successfully." };
  } catch (error) {
    console.error("deleteEvent error:", error);
    return {
      success: false,
      message: getErrorMessage(error, "Failed to delete event."),
    };
  }
}

export async function createAnnouncement(data) {
  try {
    if (!(await requireAdmin())) {
      return {
        success: false,
        message: "Only admins can create announcements.",
      };
    }

    const parsed = announcementSchema.safeParse(data);
    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Invalid announcement data.",
      };
    }

    const { title, description, date, classId } = parsed.data;

    await prisma.announcement.create({
      data: {
        title,
        description,
        date,
        classId: classId ? Number(classId) : null,
      },
    });

    revalidatePath("/list/announcements");
    revalidatePath("/list/messages");
    revalidatePath("/admin");
    revalidatePath("/student");
    revalidatePath("/teacher");
    revalidatePath("/parent");
    return { success: true, message: "Announcement created successfully." };
  } catch (error) {
    console.error("createAnnouncement error:", error);
    return {
      success: false,
      message: getErrorMessage(error, "Failed to create announcement."),
    };
  }
}

export async function updateAnnouncement(data) {
  try {
    if (!(await requireAdmin())) {
      return {
        success: false,
        message: "Only admins can update announcements.",
      };
    }

    const parsed = announcementSchema.safeParse(data);
    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Invalid announcement data.",
      };
    }

    const { id, title, description, date, classId } = parsed.data;
    if (!id) {
      return { success: false, message: "Missing announcement ID." };
    }

    await prisma.announcement.update({
      where: { id },
      data: {
        title,
        description,
        date,
        classId: classId ? Number(classId) : null,
      },
    });

    revalidatePath("/list/announcements");
    revalidatePath("/list/messages");
    revalidatePath("/admin");
    revalidatePath("/student");
    revalidatePath("/teacher");
    revalidatePath("/parent");
    return { success: true, message: "Announcement updated successfully." };
  } catch (error) {
    console.error("updateAnnouncement error:", error);
    return {
      success: false,
      message: getErrorMessage(error, "Failed to update announcement."),
    };
  }
}

export async function deleteAnnouncement(id) {
  try {
    if (!(await requireAdmin())) {
      return {
        success: false,
        message: "Only admins can delete announcements.",
      };
    }

    const numericId = Number(id);
    if (!Number.isInteger(numericId) || numericId <= 0) {
      return { success: false, message: "Invalid announcement ID." };
    }

    await prisma.announcement.delete({
      where: { id: numericId },
    });

    revalidatePath("/list/announcements");
    revalidatePath("/list/messages");
    revalidatePath("/admin");
    revalidatePath("/student");
    revalidatePath("/teacher");
    revalidatePath("/parent");
    return { success: true, message: "Announcement deleted successfully." };
  } catch (error) {
    console.error("deleteAnnouncement error:", error);
    return {
      success: false,
      message: getErrorMessage(error, "Failed to delete announcement."),
    };
  }
}

export async function createExam(data) {
  try {
    if (!(await requireAdminOrTeacher())) {
      return {
        success: false,
        message: "Only admins and teachers can create exams.",
      };
    }

    const parsed = examSchema.safeParse(data);
    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Invalid exam data.",
      };
    }

    const { title, startTime, endTime, lessonId } = parsed.data;

    await prisma.exam.create({
      data: { title, startTime, endTime, lessonId },
    });

    revalidatePath("/list/exams");
    return { success: true, message: "Exam created successfully." };
  } catch (error) {
    console.error("createExam error:", error);
    return {
      success: false,
      message: getErrorMessage(error, "Failed to create exam."),
    };
  }
}

export async function updateExam(data) {
  try {
    if (!(await requireAdminOrTeacher())) {
      return {
        success: false,
        message: "Only admins and teachers can update exams.",
      };
    }

    const parsed = examSchema.safeParse(data);
    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Invalid exam data.",
      };
    }

    const { id, title, startTime, endTime, lessonId } = parsed.data;
    if (!id) {
      return { success: false, message: "Missing exam ID." };
    }

    await prisma.exam.update({
      where: { id },
      data: { title, startTime, endTime, lessonId },
    });

    revalidatePath("/list/exams");
    return { success: true, message: "Exam updated successfully." };
  } catch (error) {
    console.error("updateExam error:", error);
    return {
      success: false,
      message: getErrorMessage(error, "Failed to update exam."),
    };
  }
}

export async function deleteExam(id) {
  try {
    if (!(await requireAdminOrTeacher())) {
      return {
        success: false,
        message: "Only admins and teachers can delete exams.",
      };
    }

    const numericId = Number(id);
    if (!Number.isInteger(numericId) || numericId <= 0) {
      return { success: false, message: "Invalid exam ID." };
    }

    await prisma.exam.delete({
      where: { id: numericId },
    });

    revalidatePath("/list/exams");
    return { success: true, message: "Exam deleted successfully." };
  } catch (error) {
    console.error("deleteExam error:", error);
    return {
      success: false,
      message: getErrorMessage(
        error,
        "Failed to delete exam. Make sure it has no linked results."
      ),
    };
  }
}

export async function createAssignment(data) {
  try {
    if (!(await requireAdminOrTeacher())) {
      return {
        success: false,
        message: "Only admins and teachers can create assignments.",
      };
    }

    const parsed = assignmentSchema.safeParse(data);
    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Invalid assignment data.",
      };
    }

    const { title, startDate, dueDate, lessonId } = parsed.data;

    await prisma.assignment.create({
      data: { title, startDate, dueDate, lessonId },
    });

    revalidatePath("/list/assignments");
    return { success: true, message: "Assignment created successfully." };
  } catch (error) {
    console.error("createAssignment error:", error);
    return {
      success: false,
      message: getErrorMessage(error, "Failed to create assignment."),
    };
  }
}

export async function updateAssignment(data) {
  try {
    if (!(await requireAdminOrTeacher())) {
      return {
        success: false,
        message: "Only admins and teachers can update assignments.",
      };
    }

    const parsed = assignmentSchema.safeParse(data);
    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Invalid assignment data.",
      };
    }

    const { id, title, startDate, dueDate, lessonId } = parsed.data;
    if (!id) {
      return { success: false, message: "Missing assignment ID." };
    }

    await prisma.assignment.update({
      where: { id },
      data: { title, startDate, dueDate, lessonId },
    });

    revalidatePath("/list/assignments");
    return { success: true, message: "Assignment updated successfully." };
  } catch (error) {
    console.error("updateAssignment error:", error);
    return {
      success: false,
      message: getErrorMessage(error, "Failed to update assignment."),
    };
  }
}

export async function deleteAssignment(id) {
  try {
    if (!(await requireAdminOrTeacher())) {
      return {
        success: false,
        message: "Only admins and teachers can delete assignments.",
      };
    }

    const numericId = Number(id);
    if (!Number.isInteger(numericId) || numericId <= 0) {
      return { success: false, message: "Invalid assignment ID." };
    }

    await prisma.assignment.delete({
      where: { id: numericId },
    });

    revalidatePath("/list/assignments");
    return { success: true, message: "Assignment deleted successfully." };
  } catch (error) {
    console.error("deleteAssignment error:", error);
    return {
      success: false,
      message: getErrorMessage(
        error,
        "Failed to delete assignment. Make sure it has no linked results."
      ),
    };
  }
}

export async function createLesson(data) {
  try {
    if (!(await requireAdmin())) {
      return { success: false, message: "Only admins can create lessons." };
    }

    const parsed = lessonSchema.safeParse(data);
    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Invalid lesson data.",
      };
    }

    const { name, day, startTime, endTime, subjectId, classId, teacherId } =
      parsed.data;

    await prisma.lesson.create({
      data: { name, day, startTime, endTime, subjectId, classId, teacherId },
    });

    revalidatePath("/list/lessons");
    revalidatePath("/student");
    revalidatePath("/teacher");
    revalidatePath("/parent");
    return { success: true, message: "Lesson created successfully." };
  } catch (error) {
    console.error("createLesson error:", error);
    return {
      success: false,
      message: getErrorMessage(error, "Failed to create lesson."),
    };
  }
}

export async function updateLesson(data) {
  try {
    if (!(await requireAdmin())) {
      return { success: false, message: "Only admins can update lessons." };
    }

    const parsed = lessonSchema.safeParse(data);
    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Invalid lesson data.",
      };
    }

    const { id, name, day, startTime, endTime, subjectId, classId, teacherId } =
      parsed.data;
    if (!id) {
      return { success: false, message: "Missing lesson ID." };
    }

    await prisma.lesson.update({
      where: { id },
      data: { name, day, startTime, endTime, subjectId, classId, teacherId },
    });

    revalidatePath("/list/lessons");
    revalidatePath("/student");
    revalidatePath("/teacher");
    revalidatePath("/parent");
    return { success: true, message: "Lesson updated successfully." };
  } catch (error) {
    console.error("updateLesson error:", error);
    return {
      success: false,
      message: getErrorMessage(error, "Failed to update lesson."),
    };
  }
}

export async function deleteLesson(id) {
  try {
    if (!(await requireAdmin())) {
      return { success: false, message: "Only admins can delete lessons." };
    }

    const numericId = Number(id);
    if (!Number.isInteger(numericId) || numericId <= 0) {
      return { success: false, message: "Invalid lesson ID." };
    }

    await prisma.lesson.delete({
      where: { id: numericId },
    });

    revalidatePath("/list/lessons");
    revalidatePath("/student");
    revalidatePath("/teacher");
    revalidatePath("/parent");
    return { success: true, message: "Lesson deleted successfully." };
  } catch (error) {
    console.error("deleteLesson error:", error);
    return {
      success: false,
      message: getErrorMessage(
        error,
        "Failed to delete lesson. Make sure it has no linked exams, assignments, or attendance records."
      ),
    };
  }
}

export async function createResult(data) {
  try {
    if (!(await requireAdminOrTeacher())) {
      return {
        success: false,
        message: "Only admins and teachers can create results.",
      };
    }

    const parsed = resultSchema.safeParse(data);
    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Invalid result data.",
      };
    }

    const { score, studentId, examId, assignmentId } = parsed.data;

    await prisma.result.create({
      data: {
        score,
        studentId,
        examId: examId ? Number(examId) : null,
        assignmentId: assignmentId ? Number(assignmentId) : null,
      },
    });

    revalidatePath("/list/results");
    return { success: true, message: "Result created successfully." };
  } catch (error) {
    console.error("createResult error:", error);
    return {
      success: false,
      message: getErrorMessage(error, "Failed to create result."),
    };
  }
}

export async function updateResult(data) {
  try {
    if (!(await requireAdminOrTeacher())) {
      return {
        success: false,
        message: "Only admins and teachers can update results.",
      };
    }

    const parsed = resultSchema.safeParse(data);
    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Invalid result data.",
      };
    }

    const { id, score, studentId, examId, assignmentId } = parsed.data;
    if (!id) {
      return { success: false, message: "Missing result ID." };
    }

    await prisma.result.update({
      where: { id },
      data: {
        score,
        studentId,
        examId: examId ? Number(examId) : null,
        assignmentId: assignmentId ? Number(assignmentId) : null,
      },
    });

    revalidatePath("/list/results");
    return { success: true, message: "Result updated successfully." };
  } catch (error) {
    console.error("updateResult error:", error);
    return {
      success: false,
      message: getErrorMessage(error, "Failed to update result."),
    };
  }
}

export async function deleteResult(id) {
  try {
    if (!(await requireAdminOrTeacher())) {
      return {
        success: false,
        message: "Only admins and teachers can delete results.",
      };
    }

    const numericId = Number(id);
    if (!Number.isInteger(numericId) || numericId <= 0) {
      return { success: false, message: "Invalid result ID." };
    }

    await prisma.result.delete({
      where: { id: numericId },
    });

    revalidatePath("/list/results");
    return { success: true, message: "Result deleted successfully." };
  } catch (error) {
    console.error("deleteResult error:", error);
    return {
      success: false,
      message: getErrorMessage(error, "Failed to delete result."),
    };
  }
}

export async function createAttendance(data) {
  try {
    if (!(await requireAdminOrTeacher())) {
      return {
        success: false,
        message: "Only admins and teachers can record attendance.",
      };
    }

    const parsed = attendanceSchema.safeParse(data);
    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Invalid attendance data.",
      };
    }

    const { date, present, studentId, lessonId } = parsed.data;

    await prisma.attendance.create({
      data: { date, present, studentId, lessonId },
    });

    revalidatePath("/list/attendance");
    revalidatePath(`/list/students/${studentId}`);
    return { success: true, message: "Attendance recorded successfully." };
  } catch (error) {
    console.error("createAttendance error:", error);
    return {
      success: false,
      message: getErrorMessage(error, "Failed to record attendance."),
    };
  }
}

export async function updateAttendance(data) {
  try {
    if (!(await requireAdminOrTeacher())) {
      return {
        success: false,
        message: "Only admins and teachers can update attendance.",
      };
    }

    const parsed = attendanceSchema.safeParse(data);
    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Invalid attendance data.",
      };
    }

    const { id, date, present, studentId, lessonId } = parsed.data;
    if (!id) {
      return { success: false, message: "Missing attendance ID." };
    }

    await prisma.attendance.update({
      where: { id },
      data: { date, present, studentId, lessonId },
    });

    revalidatePath("/list/attendance");
    revalidatePath(`/list/students/${studentId}`);
    return { success: true, message: "Attendance updated successfully." };
  } catch (error) {
    console.error("updateAttendance error:", error);
    return {
      success: false,
      message: getErrorMessage(error, "Failed to update attendance."),
    };
  }
}

export async function deleteAttendance(id) {
  try {
    if (!(await requireAdminOrTeacher())) {
      return {
        success: false,
        message: "Only admins and teachers can delete attendance records.",
      };
    }

    const numericId = Number(id);
    if (!Number.isInteger(numericId) || numericId <= 0) {
      return { success: false, message: "Invalid attendance ID." };
    }

    await prisma.attendance.delete({
      where: { id: numericId },
    });

    revalidatePath("/list/attendance");
    return { success: true, message: "Attendance deleted successfully." };
  } catch (error) {
    console.error("deleteAttendance error:", error);
    return {
      success: false,
      message: getErrorMessage(error, "Failed to delete attendance record."),
    };
  }
}
