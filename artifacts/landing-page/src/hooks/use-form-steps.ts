import { useState } from "react";

export function useFormSteps(totalSteps: number) {
  const [currentStep, setCurrentStep] = useState(1);
  const [isComplete, setIsComplete] = useState(false);

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const complete = () => setIsComplete(true);
  
  const reset = () => {
    setCurrentStep(1);
    setIsComplete(false);
  };

  return {
    currentStep,
    isComplete,
    nextStep,
    prevStep,
    complete,
    reset,
    isFirstStep: currentStep === 1,
    isLastStep: currentStep === totalSteps,
  };
}
