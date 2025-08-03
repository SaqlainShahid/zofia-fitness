import { createTRPCRouter } from "./create-context";
import hiRoute from "./routes/example/hi/route";
import { analyzeFoodProcedure } from "./routes/food/analyze/route";
import { signupProcedure } from "./routes/auth/signup/route";
import { generateWorkoutPlanProcedure } from "./routes/workout/generate/route";
import { listExercisesProcedure } from "./routes/exercise/list/route";
import { addExerciseProcedure } from "./routes/exercise/add/route";
import { logWorkoutProcedure, getWorkoutHistoryProcedure } from "./routes/workout/log/route";

export const appRouter = createTRPCRouter({
  example: createTRPCRouter({
    hi: hiRoute,
  }),
  food: createTRPCRouter({
    analyze: analyzeFoodProcedure,
  }),
  auth: createTRPCRouter({
    signup: signupProcedure,
  }),
  exercise: createTRPCRouter({
    list: listExercisesProcedure,
    add: addExerciseProcedure,
  }),
  workout: createTRPCRouter({
    generate: generateWorkoutPlanProcedure,
    log: logWorkoutProcedure,
    history: getWorkoutHistoryProcedure,
  }),
});

export type AppRouter = typeof appRouter;