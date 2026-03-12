import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { X, CheckCircle, Loader2, ArrowRight, ArrowLeft } from "lucide-react";
import { useSubmitLead } from "@workspace/api-client-react";

const INDUSTRIES = [
  "Software/Technology",
  "Manufacturing",
  "Life Sciences/Biotechnology",
  "Engineering/Construction",
  "Food & Beverage",
  "Energy/Renewables",
  "Aerospace/Defense",
  "Other",
] as const;

const formSchema = z.object({
  companyName: z.string().min(1, "Company name is required"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  industry: z.enum(INDUSTRIES).optional(),
  industryOther: z.string().optional(),
  developingNewProduct: z.enum(["Yes", "No", "Unsure"]).optional(),
  hasUsTechnicalWorkers: z.enum(["Yes", "No", "Maybe"]).optional(),
  technicalUncertainty: z.enum(["Yes", "No", "Maybe"]).optional(),
  isProfitableOrEarlyStage: z.enum(["Yes", "No", "Not Sure"]).optional(),
});

type FormData = z.infer<typeof formSchema>;

interface LeadFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TOTAL_STEPS = 4;

const stepVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 40 : -40 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -40 : 40 }),
};

function ChoiceButton({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full text-left px-5 py-3.5 rounded-xl border-2 font-medium text-sm transition-all duration-150 ${
        selected
          ? "border-[#22c55e] bg-[#22c55e]/10 text-[#16a34a]"
          : "border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50"
      }`}
    >
      {label}
    </button>
  );
}

export function LeadFormModal({ isOpen, onClose }: LeadFormModalProps) {
  const [step, setStep] = useState(0); // 0 = intro, 1-4 = form steps, 5 = success
  const [direction, setDirection] = useState(1);
  const { mutateAsync: submitLead, isPending } = useSubmitLead();

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    control,
    reset: resetForm,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onTouched",
  });

  const watchedIndustry = watch("industry");

  useEffect(() => {
    if (isOpen) {
      setStep(0);
      setDirection(1);
      resetForm();
    }
  }, [isOpen, resetForm]);

  if (!isOpen) return null;

  const goNext = async (validateFields?: (keyof FormData)[]) => {
    if (validateFields) {
      const valid = await trigger(validateFields);
      if (!valid) return;
    }
    setDirection(1);
    setStep((s) => s + 1);
  };

  const goPrev = () => {
    setDirection(-1);
    setStep((s) => s - 1);
  };

  const onSubmit = async (data: FormData) => {
    try {
      await submitLead({
        data: {
          companyName: data.companyName,
          email: data.email,
          phone: data.phone,
          industry: data.industry as any,
          industryOther: data.industryOther,
          developingNewProduct: data.developingNewProduct as any,
          hasUsTechnicalWorkers: data.hasUsTechnicalWorkers as any,
          technicalUncertainty: data.technicalUncertainty as any,
          isProfitableOrEarlyStage: data.isProfitableOrEarlyStage as any,
        },
      });
      setDirection(1);
      setStep(5);
    } catch (err) {
      console.error("Submission failed", err);
    }
  };

  const inputClasses =
    "w-full bg-white border border-gray-300 text-gray-900 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#22c55e]/40 focus:border-[#22c55e] transition-all duration-200 placeholder:text-gray-400";
  const labelClasses = "block text-sm font-semibold text-gray-700 mb-2";
  const errorClasses = "text-xs text-red-500 mt-1";

  const progressPct = step === 0 ? 0 : step === 5 ? 100 : (step / TOTAL_STEPS) * 100;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-6 sm:px-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#0A0E1A]/70 backdrop-blur-sm"
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 24 }}
          transition={{ type: "spring", damping: 28, stiffness: 320 }}
          className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl shadow-black/30 overflow-hidden flex flex-col max-h-[92vh]"
        >
          {/* Progress bar */}
          {step > 0 && step < 5 && (
            <div className="h-1 bg-gray-100">
              <motion.div
                className="h-full bg-[#22c55e]"
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.35 }}
              />
            </div>
          )}

          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded bg-[#22c55e] flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-sm" />
              </div>
              <span className="text-sm font-bold text-gray-900">
                {step === 0
                  ? "R&D Tax Credit Eligibility"
                  : step === 5
                  ? "All done!"
                  : `Step ${step} of ${TOTAL_STEPS}`}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body — animated step transitions */}
          <div className="overflow-y-auto flex-1">
            <form onSubmit={handleSubmit(onSubmit)}>
              <AnimatePresence mode="wait" custom={direction}>

                {/* Step 0: Intro */}
                {step === 0 && (
                  <motion.div
                    key="intro"
                    custom={direction}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.22 }}
                    className="px-8 py-10 flex flex-col items-center text-center"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-[#22c55e]/10 flex items-center justify-center mb-6">
                      <span className="text-3xl">💡</span>
                    </div>
                    <h2 className="text-2xl font-extrabold text-gray-900 mb-4 tracking-tight">
                      R&D Tax Credit Eligibility Survey
                    </h2>
                    <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-sm">
                      Determine your potential eligibility for the Research and Development (R&D) Tax Credit.
                      This is a preliminary survey — we'll set up a call to confirm your final qualification
                      and estimate your credit amount.
                    </p>
                    <button
                      type="button"
                      onClick={() => goNext()}
                      className="w-full bg-[#22c55e] text-white font-bold py-4 rounded-2xl hover:bg-[#16a34a] transition-colors flex items-center justify-center gap-2 text-base shadow-lg shadow-[#22c55e]/20"
                    >
                      Get Started Here! <ArrowRight className="w-5 h-5" />
                    </button>
                    <p className="mt-4 text-xs text-gray-400">Takes about 2 minutes · No commitment required</p>
                  </motion.div>
                )}

                {/* Step 1: Contact Info */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    custom={direction}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.22 }}
                    className="px-8 py-8 space-y-5"
                  >
                    <div className="mb-2">
                      <h3 className="text-xl font-extrabold text-gray-900 tracking-tight mb-1">Your contact info</h3>
                      <p className="text-sm text-gray-500">We'll send your free preliminary credit estimate here.</p>
                    </div>

                    <div>
                      <label className={labelClasses}>Company Name *</label>
                      <input {...register("companyName")} className={inputClasses} placeholder="Acme Corp" />
                      {errors.companyName && <p className={errorClasses}>{errors.companyName.message}</p>}
                    </div>

                    <div>
                      <label className={labelClasses}>Best Email Address *</label>
                      <input
                        {...register("email")}
                        type="email"
                        className={inputClasses}
                        placeholder="you@company.com"
                      />
                      {errors.email && <p className={errorClasses}>{errors.email.message}</p>}
                    </div>

                    <div>
                      <label className={labelClasses}>Phone # for a Complimentary Discovery Call</label>
                      <input
                        {...register("phone")}
                        type="tel"
                        className={inputClasses}
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Industry */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    custom={direction}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.22 }}
                    className="px-8 py-8 space-y-4"
                  >
                    <div className="mb-2">
                      <h3 className="text-xl font-extrabold text-gray-900 tracking-tight mb-1">
                        What is your company's primary industry?
                      </h3>
                      <p className="text-sm text-gray-500">Select the option that best describes your business.</p>
                    </div>

                    <Controller
                      name="industry"
                      control={control}
                      render={({ field }) => (
                        <div className="grid grid-cols-1 gap-2.5">
                          {INDUSTRIES.map((ind) => (
                            <ChoiceButton
                              key={ind}
                              label={ind}
                              selected={field.value === ind}
                              onClick={() => field.onChange(ind)}
                            />
                          ))}
                        </div>
                      )}
                    />

                    {watchedIndustry === "Other" && (
                      <div className="pt-2">
                        <label className={labelClasses}>Please specify your industry:</label>
                        <input
                          {...register("industryOther")}
                          className={inputClasses}
                          placeholder="e.g., Legal Tech, EdTech..."
                        />
                      </div>
                    )}
                  </motion.div>
                )}

                {/* Step 3: R&D Questions */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    custom={direction}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.22 }}
                    className="px-8 py-8 space-y-7"
                  >
                    <div className="mb-2">
                      <h3 className="text-xl font-extrabold text-gray-900 tracking-tight mb-1">R&D Activity Check</h3>
                      <p className="text-sm text-gray-500">Help us understand your development activities.</p>
                    </div>

                    {/* Q1 */}
                    <div>
                      <p className="text-sm font-semibold text-gray-800 mb-3 leading-snug">
                        Do you, or have you recently, engaged in activities intended to develop a new or improved product,
                        process, technique, invention, or formula?
                      </p>
                      <Controller
                        name="developingNewProduct"
                        control={control}
                        render={({ field }) => (
                          <div className="flex gap-2.5">
                            {(["Yes", "No", "Unsure"] as const).map((opt) => (
                              <ChoiceButton
                                key={opt}
                                label={opt}
                                selected={field.value === opt}
                                onClick={() => field.onChange(opt)}
                              />
                            ))}
                          </div>
                        )}
                      />
                    </div>

                    {/* Q2 */}
                    <div>
                      <p className="text-sm font-semibold text-gray-800 mb-3 leading-snug">
                        Do you have U.S.-based employees (W-2) or contractors (1099) performing hands-on technical work
                        — such as engineering, coding, formulation, or testing?
                      </p>
                      <Controller
                        name="hasUsTechnicalWorkers"
                        control={control}
                        render={({ field }) => (
                          <div className="flex gap-2.5">
                            {(["Yes", "No", "Maybe"] as const).map((opt) => (
                              <ChoiceButton
                                key={opt}
                                label={opt}
                                selected={field.value === opt}
                                onClick={() => field.onChange(opt)}
                              />
                            ))}
                          </div>
                        )}
                      />
                    </div>
                  </motion.div>
                )}

                {/* Step 4: Final R&D Questions */}
                {step === 4 && (
                  <motion.div
                    key="step4"
                    custom={direction}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.22 }}
                    className="px-8 py-8 space-y-7"
                  >
                    <div className="mb-2">
                      <h3 className="text-xl font-extrabold text-gray-900 tracking-tight mb-1">Almost there!</h3>
                      <p className="text-sm text-gray-500">Two final questions to complete your eligibility profile.</p>
                    </div>

                    {/* Q3 */}
                    <div>
                      <p className="text-sm font-semibold text-gray-800 mb-3 leading-snug">
                        Has your team encountered technical uncertainty during this work — meaning you had to experiment,
                        test, or iterate to figure out if or how something would work?
                      </p>
                      <Controller
                        name="technicalUncertainty"
                        control={control}
                        render={({ field }) => (
                          <div className="flex gap-2.5">
                            {(["Yes", "No", "Maybe"] as const).map((opt) => (
                              <ChoiceButton
                                key={opt}
                                label={opt}
                                selected={field.value === opt}
                                onClick={() => field.onChange(opt)}
                              />
                            ))}
                          </div>
                        )}
                      />
                    </div>

                    {/* Q4 */}
                    <div>
                      <p className="text-sm font-semibold text-gray-800 mb-3 leading-snug">
                        Is your business currently profitable, or are you within your first 5 years with under $5M in
                        annual revenue?
                      </p>
                      <Controller
                        name="isProfitableOrEarlyStage"
                        control={control}
                        render={({ field }) => (
                          <div className="flex gap-2.5">
                            {(["Yes", "No", "Not Sure"] as const).map((opt) => (
                              <ChoiceButton
                                key={opt}
                                label={opt}
                                selected={field.value === opt}
                                onClick={() => field.onChange(opt)}
                              />
                            ))}
                          </div>
                        )}
                      />
                    </div>
                  </motion.div>
                )}

                {/* Step 5: Success */}
                {step === 5 && (
                  <motion.div
                    key="success"
                    custom={direction}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.22 }}
                    className="px-8 py-12 flex flex-col items-center text-center"
                  >
                    <motion.div
                      initial={{ scale: 0.7, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.1, type: "spring", damping: 20 }}
                      className="w-20 h-20 bg-[#22c55e]/10 rounded-full flex items-center justify-center mb-6"
                    >
                      <CheckCircle className="w-10 h-10 text-[#22c55e]" />
                    </motion.div>
                    <h3 className="text-3xl font-extrabold text-gray-900 mb-3 tracking-tight">You're all set!</h3>
                    <p className="text-gray-500 leading-relaxed max-w-sm mb-8">
                      We've received your eligibility profile. A MainStreet R&D expert will review your answers
                      and reach out within <span className="font-semibold text-gray-700">24 hours</span> with your
                      free preliminary credit estimate.
                    </p>
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-10 py-3.5 bg-gray-900 text-white font-bold rounded-xl hover:bg-gray-800 transition-colors"
                    >
                      Close
                    </button>
                  </motion.div>
                )}

              </AnimatePresence>

              {/* Footer nav */}
              {step > 0 && step < 5 && (
                <div className="px-8 py-5 border-t border-gray-100 flex items-center justify-between bg-gray-50/50">
                  <button
                    type="button"
                    onClick={step === 1 ? () => { setDirection(-1); setStep(0); } : goPrev}
                    className="flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-800 transition-colors px-3 py-2"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>

                  {step < 4 ? (
                    <button
                      type="button"
                      onClick={() => {
                        if (step === 1) goNext(["companyName", "email"]);
                        else goNext();
                      }}
                      className="flex items-center gap-2 bg-gray-900 text-white text-sm font-bold px-7 py-3 rounded-xl hover:bg-gray-800 transition-colors"
                    >
                      Next <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isPending}
                      className="flex items-center gap-2 bg-[#22c55e] text-white text-sm font-bold px-8 py-3 rounded-xl hover:bg-[#16a34a] transition-colors shadow-lg shadow-[#22c55e]/20 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isPending ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
                        </>
                      ) : (
                        <>Submit &amp; See My Estimate</>
                      )}
                    </button>
                  )}
                </div>
              )}
            </form>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
