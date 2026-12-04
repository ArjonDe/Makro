import type { ExamPaperContent } from "../types";
import { pastExams } from "./past";
import { mockExams } from "./mock";

export const examPapers: ExamPaperContent[] = [...pastExams, ...mockExams];

export { gradingScale, gradeFor } from "../gradingScale";
