import { EntityWithNameAndId } from './EntityWithNameAndId';

export interface Exam {
  daysLeft: number;
  id: string;
  date: string;
  lecturer: EntityWithNameAndId | null;
  room: string;
  subjectShort: string;
  subject: string;
  group?: string;
  genericGroupId: string;
}
