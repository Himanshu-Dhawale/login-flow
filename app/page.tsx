'use client';

import Image from "next/image";
import { useState } from "react";
import { AccountTypeSelector } from "./components/forms/AccountTypeSelector";
import { OTPVerification } from "./components/forms/OTPVerification";
import { OTPInput } from "./components/forms/OTPInput";
import { NameInput } from "./components/forms/NameInput";
import { PasswordInput } from "./components/forms/PasswordInput";
import { ProgressBar } from "./components/ui/ProgressBar";
import { SuccessModal } from "./components/ui/SuccessModal";

export default function Home() {
  const [step, setStep] = useState(1);
  const [showModal, setShowModal] = useState(false);

  const [accountType, setAccountType] = useState<'personal' | 'business'>('personal');
  const [mobileNumber, setMobileNumber] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email] = useState('');

  const totalSteps = 5;

  const handleNext = () => {
    if (step < totalSteps) {
      setStep((s) => s + 1);
    } else {
      setShowModal(true);
    }
  };

  const handleBack = () => setStep((s) => Math.max(s - 1, 1));

  return (
    <div className="flex min-h-screen bg-gray-50 relative">
      {showModal && (
        <SuccessModal
          accountType={accountType}
          email={email}
          name={`${firstName} ${lastName}`.trim()}
          mobileNumber={mobileNumber}
        />
      )}

      <div className="flex flex-col justify-between pl-[80px] pt-[93px] pb-[80px] flex-1">
        <div className="w-[489px] h-[145px] flex flex-col gap-4">
          <h2 className="text-[#132C4A]">Let’s get started</h2>
          <h1 className="text-4xl font-bold text-[#132C4A]">Create your account</h1>
          <h3 className="text-[#132C4A] text-sm">
            Follow the steps to create your account
          </h3>
        </div>

        <Image
          src="/Group.png"
          alt="hero-image"
          width={600}
          height={384} 
        />
      </div>


      <div className="w-[708px] h-[895px] mt-[81px] bg-white rounded-[16px] shadow-md flex flex-col relative overflow-hidden z-10">
        <div className="absolute top-0 left-0 w-full">
          <ProgressBar progress={(step / totalSteps) * 100} />
        </div>

        <div className="flex flex-col flex-1 px-10 pt-10 pb-6">
          {step === 1 && (
            <>
              <h2 className="text-[18px] leading-6 text-[#232A34] font-normal mb-1">
                To join us tell us <span className="font-bold">what type of account</span>
              </h2>
              <p className="text-[#6A7078] text-[16px] mb-8">you are opening</p>
              <div className="mb-16">
                <AccountTypeSelector value={accountType} onChange={setAccountType} />
              </div>
            </>
          )}

          {step === 2 && (
            <div className="mb-16 mt-4">
              <OTPVerification
                mobileNumber={mobileNumber}
                onChangeMobileNumber={setMobileNumber}
              />
            </div>
          )}

          {step === 3 && (
            <div className="mb-16 mt-4">
              <OTPInput />
            </div>
          )}

          {step === 4 && (
            <div className="mb-16 mt-4">
              <NameInput
                firstName={firstName}
                lastName={lastName}
                onChangeFirstName={setFirstName}
                onChangeLastName={setLastName}
              />
            </div>
          )}

          {step === 5 && (
            <div className="mb-16 mt-4">
              <PasswordInput />
            </div>
          )}

          <div className="flex justify-between items-center mt-auto">
            <button
              onClick={handleBack}
              className={`w-[168px] h-12 border border-[#E6E8EC] rounded-[29px] text-[#006CFF] text-base font-medium hover:bg-gray-50 transition-colors ${
                step === 1 ? "opacity-0 pointer-events-none" : ""
              }`}
            >
              Back
            </button>
            <button
              onClick={handleNext}
              className="w-[187px] h-12 rounded-[29px] bg-[#006CFF] text-white text-base font-medium hover:bg-[#0053C7] transition-colors"
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

