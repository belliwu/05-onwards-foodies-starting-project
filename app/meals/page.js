import Link from "next/link";
import classes from "./page.module.css";
import MealsGrid from "@/commponents/meals/meals-grid";
import { getAllMeals } from "@/lib/meals";
import { Suspense } from "react";

export default async function MealsPage() {
  async function Meals() {
    const meals = await getAllMeals(); // ✅ 使用 await
    return <MealsGrid meals={meals} />;
  }

  return (
    <>
      <header className={classes.header}>
        <h1>
          Delicious meals, created{" "}
          <span className={classes.highlight}>by you</span>
        </h1>
        <p>
          Choose your favorite recipe and cook it yourself. It is easy and fun!
        </p>
        <p className={classes.cta}>
          <Link href="/meals/shares">Share Your Favorite Recipe</Link>
        </p>
      </header>
      <main className={classes.main}>
        <Suspense fallback={<p className={classes.loading}>Fetch Meals ...</p>}>
          <Meals />
        </Suspense>
      </main>
    </>
  );
}
