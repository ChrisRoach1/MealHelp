import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Calendar, ShoppingCart, ChefHat, Leaf } from "lucide-react";

const features = [
  {
    icon: Calendar,
    title: "Weekly Meal Planning",
    description:
      "Organize your entire week with an intuitive drag-and-drop meal calendar. Never wonder what's for dinner again.",
  },
  {
    icon: ShoppingCart,
    title: "Smart Shopping Lists",
    description:
      "Automatically generate shopping lists from your meal plan. Sorted by aisle to make grocery trips a breeze.",
  },
  {
    icon: ChefHat,
    title: "Recipe Discovery",
    description:
      "Browse thousands of recipes or add your own favorites. Get personalized suggestions based on your tastes.",
  },
  {
    icon: Leaf,
    title: "Dietary Preferences",
    description:
      "Set dietary restrictions and preferences. Find meals that fit your lifestyle, from keto to vegetarian.",
  },
];

export function Features() {
  return (
    <section className="border-t border-border bg-muted/30 py-20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Everything you need to simplify meals
          </h2>
          <p className="text-lg text-muted-foreground">
            Powerful features designed to take the stress out of meal planning
            and help you eat better every day.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="group border-border/50 transition-all hover:border-primary/50 hover:shadow-md"
            >
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <feature.icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

