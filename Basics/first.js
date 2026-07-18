function createWorkout(exerciseName, sets, reps, weight) {
    return { exerciseName, sets, reps, weight};
}

let workout1 = createWorkout("Bench Press", 3, 8, 150);
let workout2 = createWorkout("Squats", 3, 10, 225);
let workout3 = createWorkout("Pullups", 3, 5, 0);

let workouts = [workout1, workout2, workout3];

function printWorkouts(workouts) {
    for (const workout of workouts) {
        console.log(workout.exerciseName, workout.sets);
    }
}

printWorkouts(workouts);

function printHeavyOrLight(workouts)
{
    for(const workout of workouts)
    {
        if(workout.weight > 100)
        {
            console.log(workout.exerciseName + ": Heavy Weight");
        }
        else
        {
            console.log(workout.exerciseName + ": Light Weight");
        }
    }
}

printHeavyOrLight(workouts);

const highVolume = workouts.filter(w => w.sets > 3);
const workoutNames = workouts.map(w => w.exerciseName);

console.log(highVolume);
console.log(workoutNames);