import {
  BaseRecord,
  DataProvider,
  GetListParams,
  GetListResponse,
} from "@refinedev/core";
import type { Subject } from "@/types/SubjectType";

const mockSubjects: Subject[] = [
  {
    id: "1",
    code: "CS101",
    name: "Introduction to Computer Science",
    description:
      "Covers fundamental programming concepts, problem-solving, and core principles of software development.",
    department: "Computer Science",
    createAt: "2026-04-08T00:00:00.000Z",
  },
  {
    id: "2",
    code: "BUS210",
    name: "Principles of Marketing",
    description:
      "Introduces branding, consumer behavior, and strategic marketing techniques used in modern organizations.",
    department: "Business",
    createAt: "2026-04-08T00:00:00.000Z",
  },
  {
    id: "3",
    code: "BIO150",
    name: "General Biology",
    description:
      "Explores cell structure, genetics, evolution, and foundational biological systems in living organisms.",
    department: "Biology",
    createAt: "2026-04-08T00:00:00.000Z",
  },
  {
    id: "4",
    code: "Math 101",
    name: "Integral",
    description: "Learn how to calculate the specified area",
    department: "Math",
    createAt: "2026-04-08T00:00:00.000Z",
  },
];

const dataProvider: DataProvider = {
  getList: async <TData extends BaseRecord = BaseRecord>({
    resource,
  }: GetListParams): Promise<GetListResponse<TData>> => {
    if (resource !== "subjects") return { data: [], total: 0 };
    return {
      data: mockSubjects as unknown as TData[],
      total: mockSubjects.length,
    };
  },
  getOne: async () => {
    throw new Error("This function is not present at mock ");
  },
  create: async () => {
    throw new Error("This function is not present at mock ");
  },
  update: async () => {
    throw new Error("This function is not present at mock ");
  },
  deleteOne: async () => {
    throw new Error("This function is not present at mock ");
  },
  getApiUrl: () => "",
};

export { dataProvider };
