import { CalculatorScreen } from "../../../features/calculator/components/calculator-screen";

export default async function CalculatorPage() {
  return (
    await CalculatorScreen({
      active: "calculator",
      title: "Calculadora de Refino",
      subtitle: "Retorno, foco e bônus de cidade",
    })
  );
}

