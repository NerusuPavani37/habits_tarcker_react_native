// import { Models } from "react-native-appwrite";


export interface Habit {
  id: string;
  userId: string;
  title: string;
  description: string;
  frequency: string;
  streak_count: number;
  last_completed: string | null;
}


export interface CompletedHabit {
    habit_id : string,
    user_id : string,
    completed_at : string
}