import { CalculatorScreen } from "../features/calculator/components/calculator-screen";

export default async function Home() {
  return (
    await CalculatorScreen({
      active: "home",
      title: "Albion Online Calculator",
      subtitle: "Calculadora de refino",
    })
  );
}
