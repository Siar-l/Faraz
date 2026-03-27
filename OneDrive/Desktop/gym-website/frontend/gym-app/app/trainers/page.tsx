import { Trainers } from "./Trainers";

export default function TrainersPage() {
  return (
    <main className="min-h-screen bg-black px-4 py-12 text-white md:px-6 md:py-20">
      <div className="mx-auto max-w-6xl pt-20 md:pt-52">
        <h1 className="mb-8 md:mb-10 text-center text-2xl font-bold md:text-5xl">Unsere Trainer</h1>
        <Trainers />
      </div>
    </main>
  );
}
