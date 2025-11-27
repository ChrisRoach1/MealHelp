"use client";


import { Button } from "@/components/ui/button";
import { api } from "@/convex/_generated/api";
import { useAction } from "convex/react";

export default function Dashboard() {

  const generateAction = useAction(api.mealhelp.generateMealPlan);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Button onClick={() => generateAction()}>Generate</Button>
    </div>
  );
}
