import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  X,
  CheckCircle,
  Loader2,
  ArrowRight,
  ArrowLeft,
  Calendar,
  Upload,
  FileText,
  Check,
} from "lucide-react";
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
const CALENDAR_LINK = "https://calendar.app.google/Xa6UQKg7G6wQR2Wr9";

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
          ? "border-[#3DB87A] bg-[#3DB87A]/10 text-[#2a8f5a]"
          : "border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50"
      }`}
    >
      {label}
    </button>
  );
}

interface UploadedFile {
  name: string;
  size: number;
  objectPath?: string;
  status: "uploading" | "done" | "error";
}

function DocumentUploader() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const handleFiles = async (selected: FileList | null) => {
    if (!selected || selected.length === 0) return;

    const newFiles: UploadedFile[] = Array.from(selected).map((f) => ({
      name: f.name,
      size: f.size,
      status: "uploading" as const,
    }));

    setFiles((prev) => [...prev, ...newFiles]);
    setIsUploading(true);

    const results = await Promise.allSettled(
      Array.from(selected).map(async (file, idx) => {
        const globalIdx = files.length + idx;
        try {
          // Step 1: request presigned URL
          const res = await fetch("/api/storage/uploads/request-url", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: file.name,
              size: file.size,
              contentType: file.type || "application/octet-stream",
            }),
          });
          if (!res.ok) throw new Error("Failed to get upload URL");
          const { uploadURL, objectPath } = await res.json();

          // Step 2: upload directly to GCS
          const putRes = await fetch(uploadURL, {
            method: "PUT",
            headers: { "Content-Type": file.type || "application/octet-stream" },
            body: file,
          });
          if (!putRes.ok) throw new Error("Upload failed");

          setFiles((prev) =>
            prev.map((f, i) =>
              i === globalIdx ? { ...f, status: "done", objectPath } : f
            )
          );
        } catch {
          setFiles((prev) =>
            prev.map((f, i) =>
              i === globalIdx ? { ...f, status: "error" } : f
            )
          );
        }
      })
    );

    setIsUploading(false);
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="w-full">
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept=".pdf,.csv,.xlsx,.xls,.doc,.docx,.txt"
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />

      {/* Drop zone / button */}
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        disabled={isUploading}
        className="w-full border-2 border-dashed border-[#3DB87A]/40 rounded-xl px-6 py-5 flex flex-col items-center gap-2 hover:border-[#3DB87A]/70 hover:bg-[#3DB87A]/5 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
      >
        <Upload className="w-7 h-7 text-[#3DB87A]" />
        <span className="text-sm font-semibold text-gray-700">
          {isUploading ? "Uploading…" : "Click to upload documents"}
        </span>
        <span className="text-xs text-gray-400">
          Tax returns · Payroll reports · Employee roster · PDF, Excel, CSV, Word
        </span>
      </button>

      {/* Uploaded file list */}
      {files.length > 0 && (
        <ul className="mt-3 space-y-2">
          {files.map((f, i) => (
            <li
              key={i}
              className="flex items-center gap-3 px-3 py-2 bg-gray-50 rounded-lg border border-gray-100"
            >
              <FileText className="w-4 h-4 text-gray-400 shrink-0" />
              <span className="text-xs text-gray-700 font-medium flex-1 truncate">{f.name}</span>
              <span className="text-xs text-gray-400 shrink-0">{formatSize(f.size)}</span>
              {f.status === "uploading" && (
                <Loader2 className="w-4 h-4 text-[#3DB87A] animate-spin shrink-0" />
              )}
              {f.status === "done" && (
                <Check className="w-4 h-4 text-[#3DB87A] shrink-0" />
              )}
              {f.status === "error" && (
                <span className="text-xs text-red-500 shrink-0">Failed</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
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
    "w-full bg-white border border-gray-300 text-gray-900 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#3DB87A]/40 focus:border-[#3DB87A] transition-all duration-200 placeholder:text-gray-400";
  const labelClasses = "block text-sm font-semibold text-gray-700 mb-2";
  const errorClasses = "text-xs text-red-500 mt-1";

  const progressPct =
    step === 0 ? 0 : step === 5 ? 100 : (step / TOTAL_STEPS) * 100;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-6 sm:px-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#0A0D1A]/75 backdrop-blur-sm"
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
                className="h-full"
                style={{ background: "linear-gradient(90deg, #3DB87A, #2563EB)" }}
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.35 }}
              />
            </div>
          )}

          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
            <div className="flex items-center gap-3">
              <div
                className="w-6 h-6 rounded flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #3DB87A, #2563EB)" }}
              >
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

          {/* Body */}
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
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                      style={{ background: "linear-gradient(135deg, #3DB87A22, #2563EB22)" }}
                    >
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
                      className="w-full text-white font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2 text-base shadow-lg hover:opacity-90"
                      style={{ background: "linear-gradient(135deg, #3DB87A, #2563EB)" }}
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
                    className="px-8 py-10 flex flex-col items-center text-center"
                  >
                    <motion.div
                      initial={{ scale: 0.7, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.1, type: "spring", damping: 20 }}
                      className="w-20 h-20 rounded-full flex items-center justify-center mb-5"
                      style={{ background: "linear-gradient(135deg, #3DB87A22, #2563EB22)" }}
                    >
                      <CheckCircle className="w-11 h-11" style={{ color: "#3DB87A" }} />
                    </motion.div>

                    <h3 className="text-2xl font-extrabold text-gray-900 mb-3 tracking-tight leading-tight">
                      🎉 Success! You're one step closer to claiming these lucrative Tax Credits for the work you and your team have already done!
                    </h3>

                    <p className="text-gray-500 text-sm leading-relaxed max-w-sm mb-1">
                      A copy of your answers has been sent to your email.
                    </p>

                    <div className="w-full bg-gradient-to-br from-[#3DB87A]/5 to-[#2563EB]/5 rounded-2xl border border-[#3DB87A]/20 px-5 py-4 mb-6 text-left mt-4">
                      <p className="text-sm text-gray-700 font-medium leading-relaxed">
                        <span className="font-bold text-gray-900">Schedule a brief 15-20 minute Discovery Call</span> to finalize your eligible Qualified R&D Expenditures + Upload a few key documents = Get your final Tax Credits Estimate for review.
                      </p>
                    </div>

                    {/* CTA 1: Schedule Discovery Call */}
                    <a
                      href={CALENDAR_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2.5 text-white font-bold py-4 rounded-2xl mb-3 hover:opacity-90 transition-all shadow-lg text-sm"
                      style={{ background: "linear-gradient(135deg, #3DB87A, #2563EB)" }}
                    >
                      <Calendar className="w-5 h-5" />
                      Schedule My 15-Min Discovery Call
                    </a>

                    {/* CTA 2: Document Upload */}
                    <div className="w-full mb-4">
                      <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-3 text-center">
                        — or upload documents now —
                      </p>

                      {/* Employee Census Template Download */}
                      <a
                        href="/employee-census.xlsx"
                        download="Employee_Census_Template.xlsx"
                        className="w-full flex items-center justify-center gap-2 text-sm font-semibold text-[#3DB87A] border border-[#3DB87A]/30 bg-[#3DB87A]/5 hover:bg-[#3DB87A]/10 rounded-xl px-4 py-3 mb-3 transition-all"
                      >
                        <FileText className="w-4 h-4" />
                        Download Employee Census Template
                      </a>

                      <DocumentUploader />
                    </div>

                    <button
                      type="button"
                      onClick={onClose}
                      className="text-sm text-gray-400 hover:text-gray-600 transition-colors underline underline-offset-2 mt-2"
                    >
                      Close and explore the site
                    </button>
                  </motion.div>
                )}

              </AnimatePresence>

              {/* Footer nav */}
              {step > 0 && step < 5 && (
                <div className="px-8 py-5 border-t border-gray-100 flex items-center justify-between bg-gray-50/50 shrink-0">
                  <button
                    type="button"
                    onClick={
                      step === 1
                        ? () => { setDirection(-1); setStep(0); }
                        : goPrev
                    }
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
                      className="flex items-center gap-2 text-white text-sm font-bold px-8 py-3 rounded-xl transition-all shadow-lg disabled:opacity-70 disabled:cursor-not-allowed hover:opacity-90"
                      style={{ background: "linear-gradient(135deg, #3DB87A, #2563EB)" }}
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
