
"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, X, Check } from "lucide-react";

type DemoForm = {
  className: string;
  medium: string;
  goal: string;
  board: string;
  studentName: string;
  courseType: string;
  mobile: string;
};

const initialForm: DemoForm = {
  className: "",
  medium: "",
  goal: "",
  board: "",
  studentName: "",
  courseType: "",
  mobile: "",
};

const classes = [
  "Class 8",
  "Class 9",
  "Class 10",
  "Class 11",
  "Class 12",
  "Dropper",
];

const mediums = [
  "English",
  "Hindi (हिंदी)",
  "Urdu",
  "Tamil (தமிழ்)",
  "Malayalam",
  "Kannada",
  "Telugu (తెలుగు)",
  "Assamese",
  "Bengali",
  "Marathi (मराठी)",
  "Gujarati",
  "Can't find my Medium",
];

const goals = [
  "School/Board Exams",
  "NEET",
  "JEE",
  "Engineering Entrance Exams",
  "ISI-UGA UGB",
  "NDA Exam",
  "CUET Exam",
  "Commerce Exams",
  "UPSC Exam",
  "Defence Exams",
  "Govt/Bank Exams",
  "SAT Exam Preparation",
];

const boards = [
  "CBSE",
  "ICSE",
  "IGCSE",
  "IB",
  "State Board",
  "Other Board",
];

const courseTypes = [
  "Online - Long Term Batches",
  "Online - Prime/Short Term Batches",
  "Offline Batches",
];

type BookDemoModalProps = {
  open: boolean;
  onClose: () => void;
  onSubmit?: (data: DemoForm) => void;
};

export default function BookDemoModal({
  open,
  onClose,
  onSubmit,
}: BookDemoModalProps) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<DemoForm>(initialForm);
  const [success, setSuccess] = useState(false);
  const [boardSearch, setBoardSearch] = useState("");

  if (!open) return null;

  const updateForm = (key: keyof DemoForm, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const nextStep = () => {
    if (step === 1 && !form.className) return;
    if (step === 2 && !form.medium) return;
    if (step === 3 && !form.goal) return;
    if (step === 4 && (!form.board || !form.studentName.trim())) return;

    setStep((prev) => Math.min(prev + 1, 5));
  };

  const previousStep = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const closeModal = () => {
    onClose();
    setStep(1);
    setForm(initialForm);
    setSuccess(false);
    setBoardSearch("");
  };

  const submitForm = () => {
    if (
      !form.courseType ||
      !/^[6-9]\d{9}$/.test(form.mobile.replace(/\D/g, "").slice(-10))
    ) {
      return;
    }

    onSubmit?.(form);
    setSuccess(true);
  };

  const filteredBoards = boards.filter((board) =>
    board.toLowerCase().includes(boardSearch.toLowerCase())
  );

  const canContinue =
    (step === 1 && !!form.className) ||
    (step === 2 && !!form.medium) ||
    (step === 3 && !!form.goal) ||
    (step === 4 && !!form.board && !!form.studentName.trim()) ||
    (step === 5 &&
      !!form.courseType &&
      /^[6-9]\d{9}$/.test(form.mobile.replace(/\D/g, "").slice(-10)));

  const selectClass =
    "flex min-h-[52px] items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 text-left text-sm font-medium text-[#17343B] transition hover:border-[#013770]";

  const selectedClass =
    "border-[#013770] bg-[#013770]/5 text-[#013770] ring-1 ring-[#013770]";

  const headingClass =
    "mb-4 text-xl font-bold text-[#17343B] sm:text-2xl";

  const optionButton = (
    label: string,
    selected: boolean,
    onClick: () => void
  ) => (
    <button
      key={label}
      type="button"
      onClick={onClick}
      className={`${selectClass} ${selected ? selectedClass : ""}`}
    >
      <span>{label}</span>
      <span
        className={`flex h-5 w-5 items-center justify-center rounded-full border ${
          selected
            ? "border-[#013770] bg-[#013770] text-white"
            : "border-gray-300"
        }`}
      >
        {selected && <Check size={13} />}
      </span>
    </button>
  );

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm sm:p-6"
      onClick={closeModal}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-[850px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {!success && (
          <>
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 sm:px-8">
              <button
                type="button"
                onClick={step === 1 ? closeModal : previousStep}
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#17343B] hover:bg-gray-100"
                aria-label="Go back"
              >
                <ArrowLeft size={21} />
              </button>

              <span className="text-sm font-semibold text-gray-500">
                Step {step} of 5
              </span>

              <button
                type="button"
                onClick={closeModal}
                className="flex h-9 w-9 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100"
                aria-label="Close form"
              >
                <X size={21} />
              </button>
            </div>

            <div className="h-1.5 w-full bg-gray-100">
              <div
                className="h-full bg-[#FCC802] transition-all duration-500"
                style={{ width: `${(step / 5) * 100}%` }}
              />
            </div>
          </>
        )}

        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
          {success ? (
            <div className="flex min-h-[350px] flex-col items-center justify-center text-center">
              <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600">
                <Check size={42} />
              </div>
              <h2 className="text-2xl font-extrabold text-[#013770]">
                Thank you!
              </h2>
              <p className="mt-3 max-w-md text-gray-600">
                Your demo request details have been collected. Our team will
                contact you after your details are submitted to our system.
              </p>
              <button
                onClick={closeModal}
                className="mt-7 rounded-xl bg-[#013770] px-8 py-3 font-semibold text-white hover:bg-[#022b55]"
              >
                Done
              </button>
            </div>
          ) : (
            <>
              {step === 1 && (
                <>
                  <h1 className="mb-8 text-center text-2xl font-extrabold text-black sm:text-3xl">
                    Let’s book a{" "}
                    <span className="text-[#F07848]">free demo</span> session
                    for you
                  </h1>

                  <h2 className={headingClass}>Select Class</h2>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {classes.map((item) =>
                      optionButton(
                        item,
                        form.className === item,
                        () => updateForm("className", item)
                      )
                    )}
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <div className="mb-5 rounded-lg bg-gray-100 px-4 py-3 text-sm text-gray-600">
                    {form.className}
                  </div>

                  <h2 className={headingClass}>
                    What is your current school medium?
                  </h2>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {mediums.map((item) =>
                      optionButton(
                        item,
                        form.medium === item,
                        () => updateForm("medium", item)
                      )
                    )}
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <div className="mb-5 rounded-lg bg-gray-100 px-4 py-3 text-sm text-gray-600">
                    {form.className} | {form.medium}
                  </div>

                  <h2 className={headingClass}>Goals</h2>
                  <p className="mb-5 text-sm text-gray-500">
                    You can select only one option
                  </p>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {goals.map((item) =>
                      optionButton(
                        item,
                        form.goal === item,
                        () => updateForm("goal", item)
                      )
                    )}
                  </div>
                </>
              )}

              {step === 4 && (
                <>
                  <div className="mb-5 rounded-lg bg-gray-100 px-4 py-3 text-sm text-gray-600">
                    {form.className} | {form.medium} | {form.goal}
                  </div>

                  <h2 className={headingClass}>Select a board</h2>

                  <div className="grid grid-cols-2 gap-3">
                    {filteredBoards.map((item) =>
                      optionButton(
                        item,
                        form.board === item,
                        () => updateForm("board", item)
                      )
                    )}
                  </div>

                  <input
                    type="text"
                    value={boardSearch}
                    onChange={(e) => setBoardSearch(e.target.value)}
                    placeholder="Search other boards"
                    className="mt-5 h-12 w-full rounded-xl border border-gray-300 px-4 text-sm outline-none focus:border-[#013770]"
                  />

                  <div className="mt-7">
                    <label className="mb-3 block text-lg font-bold text-[#17343B]">
                      Enter student’s name
                    </label>
                    <input
                      type="text"
                      value={form.studentName}
                      onChange={(e) =>
                        updateForm("studentName", e.target.value)
                      }
                      placeholder="For eg. Student Name"
                      className="h-12 w-full rounded-xl border border-gray-300 px-4 text-sm outline-none focus:border-[#013770]"
                    />
                  </div>
                </>
              )}

              {step === 5 && (
                <>
                  <h2 className="mb-2 text-xl font-bold text-[#17343B]">
                    Enter student’s name
                  </h2>
                  <p className="mb-5 text-sm text-gray-500">
                    {form.studentName} | {form.className}
                  </p>

                  <h2 className={headingClass}>
                    What type of course do you prefer?
                  </h2>

                  <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {courseTypes.map((item) =>
                      optionButton(
                        item,
                        form.courseType === item,
                        () => updateForm("courseType", item)
                      )
                    )}
                  </div>

                  <h2 className="mb-2 text-xl font-bold text-black">
                    Mobile number
                  </h2>
                  <p className="mb-4 text-sm text-gray-500">
                    Please enter your mobile number
                  </p>

                  <div className="flex gap-3">
                    <div className="flex h-12 items-center rounded-xl border border-gray-300 px-4 text-sm">
                      +91
                    </div>
                    <input
                      type="tel"
                      value={form.mobile}
                      onChange={(e) =>
                        updateForm(
                          "mobile",
                          e.target.value.replace(/\D/g, "").slice(0, 10)
                        )
                      }
                      placeholder="Enter mobile number"
                      maxLength={10}
                      className="h-12 min-w-0 flex-1 rounded-xl border border-gray-300 px-4 text-sm outline-none focus:border-[#013770]"
                    />
                  </div>
                </>
              )}
            </>
          )}
        </div>

        {!success && (
          <div className="border-t border-gray-100 bg-white px-5 py-4 sm:px-8">
            {step < 5 ? (
              <button
                type="button"
                disabled={!canContinue}
                onClick={nextStep}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#013770] py-3.5 font-bold text-white transition hover:bg-[#022b55] disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400"
              >
                Next <ArrowRight size={18} />
              </button>
            ) : (
              <button
                type="button"
                disabled={!canContinue}
                onClick={submitForm}
                className="w-full rounded-xl bg-[#013770] py-3.5 font-bold text-white transition hover:bg-[#022b55] disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400"
              >
                Submit Demo Request
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
