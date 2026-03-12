import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { X, CheckCircle, Loader2, ArrowRight, ArrowLeft } from "lucide-react";
import { useSubmitLead } from "@workspace/api-client-react";
import { useFormSteps } from "@/hooks/use-form-steps";

const formSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email address"),
  jobTitle: z.string().optional(),
  company: z.string().min(1, "Company name is required"),
  phone: z.string().optional(),
  employeeCount: z.enum(["1-10", "11-50", "51-200", "201-1000", "1000+"]).optional(),
  annualRevenue: z.enum(["Under $1M", "$1M-$5M", "$5M-$25M", "$25M-$100M", "$100M+"]).optional(),
  biggestChallenge: z.string().optional(),
  howDidYouHear: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

interface LeadFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LeadFormModal({ isOpen, onClose }: LeadFormModalProps) {
  const { currentStep, isComplete, nextStep, prevStep, complete, reset } = useFormSteps(3);
  const { mutateAsync: submitLead, isPending } = useSubmitLead();

  const {
    register,
    handleSubmit,
    trigger,
    reset: resetForm,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onTouched",
  });

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      reset();
      resetForm();
    }
  }, [isOpen, reset, resetForm]);

  if (!isOpen) return null;

  const handleNext = async () => {
    let fieldsToValidate: any[] = [];
    if (currentStep === 1) fieldsToValidate = ["firstName", "lastName", "email", "jobTitle"];
    if (currentStep === 2) fieldsToValidate = ["company", "phone", "employeeCount", "annualRevenue"];

    const isStepValid = await trigger(fieldsToValidate);
    if (isStepValid) nextStep();
  };

  const onSubmit = async (data: FormData) => {
    try {
      await submitLead({
        data: {
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          company: data.company,
          jobTitle: data.jobTitle,
          phone: data.phone,
          employeeCount: data.employeeCount as any,
          annualRevenue: data.annualRevenue as any,
          biggestChallenge: data.biggestChallenge,
          howDidYouHear: data.howDidYouHear,
        }
      });
      complete();
    } catch (error) {
      console.error("Submission failed", error);
    }
  };

  const inputClasses = "w-full bg-white border border-gray-300 text-gray-900 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200 placeholder:text-gray-400";
  const labelClasses = "block text-sm font-semibold text-gray-700 mb-2";
  const errorClasses = "text-sm text-red-500 mt-1 flex items-center";

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-8 sm:px-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#0A0E1A]/60 backdrop-blur-sm"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl shadow-black/20 overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
            <h2 className="text-lg font-bold text-gray-900">
              {isComplete ? "Success" : `Step ${currentStep} of 3`}
            </h2>
            <button
              onClick={onClose}
              className="p-2 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 sm:p-8 overflow-y-auto custom-scrollbar">
            {isComplete ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-10 text-center"
              >
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-3xl font-extrabold text-gray-900 mb-3 tracking-tight">You're on your way!</h3>
                <p className="text-lg text-gray-600 max-w-sm mb-8 leading-relaxed">
                  We've received your information. A MainStreet expert will review your profile and reach out within 24 hours.
                </p>
                <button
                  onClick={onClose}
                  className="px-8 py-3.5 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 transition-colors duration-200 w-full sm:w-auto"
                >
                  Close & Return
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                
                {/* Step 1: Personal Info */}
                <div className={currentStep === 1 ? "block" : "hidden"}>
                  <div className="mb-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 tracking-tight">Tell us about yourself</h3>
                    <p className="text-gray-500">Let's start with the basics.</p>
                  </div>
                  
                  <div className="grid sm:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className={labelClasses}>First Name *</label>
                      <input {...register("firstName")} className={inputClasses} placeholder="Jane" />
                      {errors.firstName && <p className={errorClasses}>{errors.firstName.message}</p>}
                    </div>
                    <div>
                      <label className={labelClasses}>Last Name *</label>
                      <input {...register("lastName")} className={inputClasses} placeholder="Doe" />
                      {errors.lastName && <p className={errorClasses}>{errors.lastName.message}</p>}
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <label className={labelClasses}>Work Email *</label>
                    <input {...register("email")} type="email" className={inputClasses} placeholder="jane@company.com" />
                    {errors.email && <p className={errorClasses}>{errors.email.message}</p>}
                  </div>
                  
                  <div>
                    <label className={labelClasses}>Job Title</label>
                    <input {...register("jobTitle")} className={inputClasses} placeholder="Founder, CEO, etc." />
                  </div>
                </div>

                {/* Step 2: Company Info */}
                <div className={currentStep === 2 ? "block" : "hidden"}>
                  <div className="mb-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 tracking-tight">About your company</h3>
                    <p className="text-gray-500">Help us understand the size and scope of your business.</p>
                  </div>
                  
                  <div className="grid sm:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className={labelClasses}>Company Name *</label>
                      <input {...register("company")} className={inputClasses} placeholder="Acme Corp" />
                      {errors.company && <p className={errorClasses}>{errors.company.message}</p>}
                    </div>
                    <div>
                      <label className={labelClasses}>Phone Number</label>
                      <input {...register("phone")} className={inputClasses} placeholder="(555) 123-4567" />
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <label className={labelClasses}>Number of Employees</label>
                    <div className="relative">
                      <select {...register("employeeCount")} className={`${inputClasses} appearance-none cursor-pointer`}>
                        <option value="">Select an option</option>
                        <option value="1-10">1-10 employees</option>
                        <option value="11-50">11-50 employees</option>
                        <option value="51-200">51-200 employees</option>
                        <option value="201-1000">201-1000 employees</option>
                        <option value="1000+">1000+ employees</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <label className={labelClasses}>Annual Revenue</label>
                    <div className="relative">
                      <select {...register("annualRevenue")} className={`${inputClasses} appearance-none cursor-pointer`}>
                        <option value="">Select an option</option>
                        <option value="Under $1M">Under $1M</option>
                        <option value="$1M-$5M">$1M - $5M</option>
                        <option value="$5M-$25M">$5M - $25M</option>
                        <option value="$25M-$100M">$25M - $100M</option>
                        <option value="$100M+">$100M+</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 3: Additional Details */}
                <div className={currentStep === 3 ? "block" : "hidden"}>
                  <div className="mb-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 tracking-tight">Help us help you</h3>
                    <p className="text-gray-500">Just a couple more questions to route you to the right expert.</p>
                  </div>
                  
                  <div className="mb-6">
                    <label className={labelClasses}>What's your biggest financial challenge right now?</label>
                    <textarea 
                      {...register("biggestChallenge")} 
                      className={`${inputClasses} min-h-[120px] resize-none`} 
                      placeholder="E.g., We are hiring fast and need to offset payroll taxes..." 
                    />
                  </div>
                  
                  <div>
                    <label className={labelClasses}>How did you hear about us?</label>
                    <div className="relative">
                      <select {...register("howDidYouHear")} className={`${inputClasses} appearance-none cursor-pointer`}>
                        <option value="">Select an option</option>
                        <option value="google">Google Search</option>
                        <option value="social">Social Media (LinkedIn, Twitter)</option>
                        <option value="referral">Friend or Colleague</option>
                        <option value="news">News Article / PR</option>
                        <option value="other">Other</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Navigation Footer */}
                <div className="flex items-center justify-between pt-6 mt-6 border-t border-gray-100">
                  {currentStep > 1 ? (
                    <button
                      type="button"
                      onClick={prevStep}
                      className="flex items-center text-gray-500 hover:text-gray-900 font-medium px-4 py-2 transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" /> Back
                    </button>
                  ) : (
                    <div></div> // Spacer
                  )}

                  {currentStep < 3 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="flex items-center bg-gray-900 text-white px-8 py-3 rounded-xl font-semibold hover:bg-gray-800 transition-colors shadow-lg shadow-black/10 hover:shadow-xl hover:-translate-y-0.5"
                    >
                      Next <ArrowRight className="w-4 h-4 ml-2" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isPending}
                      className="flex items-center bg-primary text-primary-foreground px-10 py-3 rounded-xl font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                    >
                      {isPending ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        "See My Savings"
                      )}
                    </button>
                  )}
                </div>

              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
