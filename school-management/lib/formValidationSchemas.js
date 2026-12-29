import { z } from "zod";

export const teacherSchema = z.object({
  id: z.string().optional(),
  username: z
    .string()
    .trim()
    .min(3, { message: "Username must be at least 3 characters long!" })
    .max(20, { message: "Username must be at most 20 characters long!" }),
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters long!" })
    .optional()
    .or(z.literal("")),
  name: z.string().trim().min(1, { message: "First name is required!" }),
  surname: z.string().trim().min(1, { message: "Last name is required!" }),
  email: z
    .string()
    .trim()
    .email({ message: "Invalid email address!" })
    .optional()
    .or(z.literal("")),
  phone: z.string().trim().optional().or(z.literal("")),
  address: z.string().trim().min(1, { message: "Address is required!" }),
  bloodType: z.string().trim().min(1, { message: "Blood type is required!" }),
  birthday: z.coerce.date({ message: "Valid birthday is required!" }),
  sex: z.enum(["MALE", "FEMALE"], { message: "Sex is required!" }),
  img: z.string().optional().or(z.literal("")),
});

export const studentSchema = teacherSchema.extend({
  parentId: z.string().trim().min(1, { message: "Parent ID is required!" }),
  classId: z.coerce
    .number({ message: "Class ID must be a number!" })
    .int()
    .positive({ message: "Class ID is required!" }),
  gradeId: z.coerce
    .number({ message: "Grade ID must be a number!" })
    .int()
    .positive({ message: "Grade ID is required!" }),
});

export const subjectSchema = z.object({
  id: z.coerce.number().int().positive().optional(),
  name: z
    .string()
    .trim()
    .min(1, { message: "Subject name is required!" })
    .max(60, { message: "Subject name must be at most 60 characters!" }),
});

export const classSchema = z.object({
  id: z.coerce.number().int().positive().optional(),
  name: z
    .string()
    .trim()
    .min(1, { message: "Class name is required!" })
    .max(20, { message: "Class name must be at most 20 characters!" }),
  capacity: z.coerce
    .number({ message: "Capacity must be a number!" })
    .int()
    .positive({ message: "Capacity must be greater than 0!" }),
  gradeId: z.coerce
    .number({ message: "Grade ID must be a number!" })
    .int()
    .positive({ message: "Grade ID is required!" }),
  supervisorId: z.string().trim().optional().or(z.literal("")),
});

export const parentSchema = z.object({
  id: z.string().optional(),
  username: z
    .string()
    .trim()
    .min(3, { message: "Username must be at least 3 characters long!" })
    .max(20, { message: "Username must be at most 20 characters long!" }),
  name: z.string().trim().min(1, { message: "First name is required!" }),
  surname: z.string().trim().min(1, { message: "Last name is required!" }),
  email: z
    .string()
    .trim()
    .email({ message: "Invalid email address!" })
    .optional()
    .or(z.literal("")),
  phone: z.string().trim().min(1, { message: "Phone number is required!" }),
  address: z.string().trim().min(1, { message: "Address is required!" }),
});

export const eventSchema = z.object({
  id: z.coerce.number().int().positive().optional(),
  title: z
    .string()
    .trim()
    .min(1, { message: "Title is required!" })
    .max(100, { message: "Title must be at most 100 characters!" }),
  description: z.string().trim().min(1, { message: "Description is required!" }),
  startTime: z.coerce.date({ message: "Valid start date/time is required!" }),
  endTime: z.coerce.date({ message: "Valid end date/time is required!" }),
  classId: z
    .union([z.coerce.number().int().positive(), z.literal(""), z.null()])
    .optional(),
});

export const announcementSchema = z.object({
  id: z.coerce.number().int().positive().optional(),
  title: z
    .string()
    .trim()
    .min(1, { message: "Title is required!" })
    .max(100, { message: "Title must be at most 100 characters!" }),
  description: z.string().trim().min(1, { message: "Description is required!" }),
  date: z.coerce.date({ message: "Valid date is required!" }),
  classId: z
    .union([z.coerce.number().int().positive(), z.literal(""), z.null()])
    .optional(),
});

export const examSchema = z.object({
  id: z.coerce.number().int().positive().optional(),
  title: z
    .string()
    .trim()
    .min(1, { message: "Title is required!" })
    .max(100, { message: "Title must be at most 100 characters!" }),
  startTime: z.coerce.date({ message: "Valid start date/time is required!" }),
  endTime: z.coerce.date({ message: "Valid end date/time is required!" }),
  lessonId: z.coerce
    .number({ message: "Lesson ID must be a number!" })
    .int()
    .positive({ message: "Lesson ID is required!" }),
});

export const assignmentSchema = z.object({
  id: z.coerce.number().int().positive().optional(),
  title: z
    .string()
    .trim()
    .min(1, { message: "Title is required!" })
    .max(100, { message: "Title must be at most 100 characters!" }),
  startDate: z.coerce.date({ message: "Valid start date is required!" }),
  dueDate: z.coerce.date({ message: "Valid due date is required!" }),
  lessonId: z.coerce
    .number({ message: "Lesson ID must be a number!" })
    .int()
    .positive({ message: "Lesson ID is required!" }),
});

export const lessonSchema = z.object({
  id: z.coerce.number().int().positive().optional(),
  name: z
    .string()
    .trim()
    .min(1, { message: "Lesson name is required!" })
    .max(100, { message: "Lesson name must be at most 100 characters!" }),
  day: z.enum(["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY"], {
    message: "Day is required!",
  }),
  startTime: z.coerce.date({ message: "Valid start date/time is required!" }),
  endTime: z.coerce.date({ message: "Valid end date/time is required!" }),
  subjectId: z.coerce
    .number({ message: "Subject ID must be a number!" })
    .int()
    .positive({ message: "Subject ID is required!" }),
  classId: z.coerce
    .number({ message: "Class ID must be a number!" })
    .int()
    .positive({ message: "Class ID is required!" }),
  teacherId: z.string().trim().min(1, { message: "Teacher ID is required!" }),
});

export const resultSchema = z
  .object({
    id: z.coerce.number().int().positive().optional(),
    score: z.coerce
      .number({ message: "Score must be a number!" })
      .int()
      .min(0, { message: "Score must be between 0 and 100!" })
      .max(100, { message: "Score must be between 0 and 100!" }),
    studentId: z.string().trim().min(1, { message: "Student ID is required!" }),
    examId: z
      .union([z.coerce.number().int().positive(), z.literal(""), z.null()])
      .optional(),
    assignmentId: z
      .union([z.coerce.number().int().positive(), z.literal(""), z.null()])
      .optional(),
  })
  .refine((data) => Boolean(data.examId) || Boolean(data.assignmentId), {
    message: "Provide either an Exam ID or an Assignment ID.",
    path: ["examId"],
  });

export const attendanceSchema = z.object({
  id: z.coerce.number().int().positive().optional(),
  date: z.coerce.date({ message: "Valid date is required!" }),
  present: z.preprocess(
    (val) => (val === "true" ? true : val === "false" ? false : val),
    z.boolean({ message: "Attendance status is required!" })
  ),
  studentId: z.string().trim().min(1, { message: "Student ID is required!" }),
  lessonId: z.coerce
    .number({ message: "Lesson ID must be a number!" })
    .int()
    .positive({ message: "Lesson ID is required!" }),
});
