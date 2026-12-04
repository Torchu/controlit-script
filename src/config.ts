export const config: Config = {
  workingHours: {
    default: {
      start: {
        hour: 7,
        minute: 0,
      },
      end: {
        hour: 15,
        minute: 0,
      },
    },
  },
  // [{month: MM, day: DD}]
  holidays: [
    { month: 1, day: 1 }, // National
    { month: 1, day: 6 }, // National
    { month: 4, day: 3 }, // National
    { month: 5, day: 1 }, // National
    { month: 5, day: 25 }, // Local
    { month: 7, day: 28 }, // Regional
    { month: 8, day: 15 }, // National
    { month: 9, day: 15 }, // Regional
    { month: 10, day: 12 }, // National
    { month: 12, day: 7 }, // Regional
    { month: 12, day: 8 }, // National
    { month: 12, day: 25 }, // National
  ],
  // [{start: {month: MM, day: DD}, end: {month: MM, day: DD}}] both included
  vacations: [
    // 31 days + 5 from previous year
    { start: { month: 1, day: 2 }, end: { month: 1, day: 5 } }, // New Year 1 (2;2)
    { start: { month: 1, day: 7 }, end: { month: 1, day: 9 } }, // New Year 2 (3;5)
    { start: { month: 1, day: 26 }, end: { month: 1, day: 26 } }, // Depor - Racing (1;6)
    { start: { month: 4, day: 23 }, end: { month: 4, day: 24 } }, // Surgery (2;8)
    { start: { month: 5, day: 29 }, end: { month: 5, day: 29 } }, // Megadeth (1;9)
    { start: { month: 6, day: 22 }, end: { month: 7, day: 10 } }, // Summer Vacation (15;24)
    { start: { month: 8, day: 17 }, end: { month: 8, day: 21 } }, // Malaga's Fair (5;29)
    { start: { month: 12, day: 14 }, end: { month: 12, day: 22 } }, // Sevilla's football trip (7; 36)
  ],
  // [{start: {month: MM, day: DD}, end: {month: MM, day: DD}}] both included
  sickLeaves: [],
};

type Config = {
  workingHours: Record<string, WorkingHours>;
  holidays: Day[];
  vacations: { start: Day; end: Day }[];
  sickLeaves: { start: Day; end: Day }[];
};

type WorkingHours = {
  start: {
    hour: number;
    minute: number;
  };
  end: {
    hour: number;
    minute: number;
  };
};

type Day = {
  month: number;
  day: number;
};
