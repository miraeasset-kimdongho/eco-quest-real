export type Tag = 'outdoor' | 'campus' | 'home';

export type Story = {
  id: string;
  text: string;
  choices: {
    label: string;
    tag: Tag;
  }[];
};

export type Quest = {
  title: string;
  desc: string;
  tag: Tag;
};

export type HistoryItem = {
  date: string;
  title: string;
  tag: Tag;
};

export type UserState = {
  lastCompletedDate: string | null;
  streak: number;
  history: HistoryItem[];
  devMode?: boolean;
  devRuns?: number;
};

export type DailyStatus = 'story' | 'quest' | 'complete';

export type DailyState = {
  date: string;
  story: Story;
  choiceTag?: Tag;
  quest?: Quest;
  status: DailyStatus;
};

