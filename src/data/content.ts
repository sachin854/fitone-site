export type Program = { slug: string; title: string; duration: string; level: string; description: string; overview: string; outcomes: string[] };

export const programs: Program[] = [
  { slug: "strength-training", title: "Strength Training", duration: "60 min", level: "All levels", description: "Compound mechanics. Progressive strength.", overview: "A coach-guided strength practice built around foundational movement and progressive loading.", outcomes: ["Build barbell confidence", "Train full-body strength", "Progress at your own pace"] },
  { slug: "personal-training", title: "Personal Training", duration: "60 min", level: "1-on-1", description: "Coaching shaped around you.", overview: "Individual coaching that starts with your goals, experience, and movement needs.", outcomes: ["One-to-one coaching", "A plan built around your goal", "Regular progress conversations"] },
  { slug: "functional-fitness", title: "Functional Fitness", duration: "50 min", level: "All levels", description: "Move well. Build useful capacity.", overview: "Multi-directional movement, strength, and conditioning in a coach-led session.", outcomes: ["Improve movement confidence", "Develop strength and stamina", "Scale sessions to your level"] },
  { slug: "weight-management", title: "Weight Management", duration: "45 min", level: "Beginner friendly", description: "Build repeatable training habits.", overview: "A steady approach to movement, resistance work, and practical habits. Outcomes vary by person.", outcomes: ["Establish a sustainable routine", "Build whole-body strength", "Discuss goals with a qualified coach"] },
  { slug: "bodybuilding", title: "Bodybuilding", duration: "75 min", level: "Intermediate", description: "Train with intent and structure.", overview: "Focused resistance training with attention to exercise selection, technique, and recovery.", outcomes: ["Learn purposeful exercise selection", "Train with progressive structure", "Build consistency over time"] },
  { slug: "cardio-endurance", title: "Cardio & Endurance", duration: "45 min", level: "All levels", description: "Find your pace. Build your engine.", overview: "Conditioning sessions that can be adjusted to your current training experience.", outcomes: ["Develop aerobic capacity", "Practice pacing", "Support everyday energy"] },
  { slug: "hiit-training", title: "HIIT Training", duration: "45 min", level: "Intermediate", description: "Short, purposeful work intervals.", overview: "Interval-based conditioning with a coach guiding exercise choice and pacing.", outcomes: ["Practice interval work", "Develop conditioning", "Choose appropriate intensity"] },
  { slug: "womens-fitness", title: "Women's Fitness", duration: "50 min", level: "All levels", description: "Strength training for your goals.", overview: "Inclusive, coach-led training shaped around individual goals and experience.", outcomes: ["Train in a supportive setting", "Build strength and confidence", "Set a personal pace"] },
  { slug: "yoga-mobility", title: "Yoga & Mobility", duration: "50 min", level: "Recovery", description: "Make room for control and range.", overview: "Guided mobility and movement practice focused on control, breathing, and range.", outcomes: ["Practice controlled mobility", "Build body awareness", "Create space for recovery"] },
  { slug: "athletic-conditioning", title: "Athletic Conditioning", duration: "60 min", level: "Advanced", description: "Train for the demands of your sport.", overview: "Athletic movement and conditioning planned around your sport, experience, and recovery.", outcomes: ["Practice athletic movement", "Build strength and conditioning", "Scale work to your training phase"] },
];

export const goals = ["Fat loss", "Muscle gain", "Strength", "Endurance", "Body transformation", "General fitness"];

export const plans = [
  { id: "core", name: "FITZONE FITNESS // CORE", position: "01", rate: null, tone: "core", description: "Essential floor access" },
  { id: "pro", name: "FITZONE FITNESS // PRO", position: "02", rate: null, tone: "pro", description: "Full performance access" },
  { id: "elite", name: "FITZONE FITNESS // ELITE", position: "03", rate: null, tone: "elite", description: "Personal coaching" },
];

export const zones = ["Strength Zone", "Cardio Arena", "Free Weights", "Functional Training", "Personal Training", "Recovery Area", "Changing Facilities"];
