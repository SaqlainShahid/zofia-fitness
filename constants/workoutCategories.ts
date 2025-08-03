export interface WorkoutCategory {
  id: string;
  title: string;
  image: string;
  description: string;
}

const workoutCategories: WorkoutCategory[] = [
  {
    id: "booty-lift-shape",
    title: "Booty Lift & Shape",
    image: "https://r2-pub.rork.com/attachments/urr52hvv368t05adctm7d",
    description: "Targeted exercises to lift, tone and shape your glutes",
  },
  {
    id: "abs-sculpting",
    title: "Abs Sculpting",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop",
    description: "Core-focused workouts to sculpt and strengthen your abs",
  },
  {
    id: "lean-legs",
    title: "Lean Legs",
    image: "https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?q=80&w=800&auto=format&fit=crop",
    description: "Tone and strengthen your legs with targeted exercises",
  },
  {
    id: "upper-body-blast",
    title: "Upper Body Blast",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop",
    description: "Build strength and definition in your arms, shoulders and back",
  },
  {
    id: "at-home",
    title: "At Home Workouts",
    image: "https://r2-pub.rork.com/attachments/zm8eo2pf5zojxmytjyj9m",
    description: "No equipment needed, workout from the comfort of your home",
  },
  {
    id: "gym",
    title: "Gym",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop",
    description: "Maximize your gym time with guided workouts",
  },
  {
    id: "lose-weight",
    title: "Lose Weight",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop",
    description: "Programs designed to help you shed pounds effectively",
  },
  {
    id: "get-fit",
    title: "Get Fit",
    image: "https://images.unsplash.com/photo-1571019613576-2b22c76fd955?q=80&w=800&auto=format&fit=crop",
    description: "Improve your overall fitness and strength",
  },
  {
    id: "postnatal",
    title: "Postnatal",
    image: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?q=80&w=800&auto=format&fit=crop",
    description: "Rebuild strength after pregnancy",
  },
  {
    id: "pilates",
    title: "Pilates",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop",
    description: "Focus on core strength, posture and flexibility",
  },
];

export default workoutCategories;