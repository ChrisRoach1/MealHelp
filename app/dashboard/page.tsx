"use client";


import { Button } from "@/components/ui/button";
import { api } from "@/convex/_generated/api";
import { useAction, useMutation } from "convex/react";
import { useRouter } from "next/navigation";
import Router from "next/router";

export default function Dashboard() {

  const startGenerating = useMutation(api.mealhelp.createMealsRecord);
  const router = useRouter();

  const handleGenerate = async () =>{
    const id = await startGenerating();

    router.push(`dashboard/${id}`);
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Button onClick={() => handleGenerate()}>Generate</Button>
    </div>
  );
}
