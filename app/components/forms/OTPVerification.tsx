'use client';

import { ChevronDown } from 'lucide-react';

interface OTPVerificationProps {
    mobileNumber: string;
    onChangeMobileNumber: (value: string) => void;
}

export function OTPVerification({ mobileNumber, onChangeMobileNumber }: OTPVerificationProps) {
    return (
        <div className="flex flex-col">
            <h2 className="text-[24px] font-bold text-[#132C4A] mb-8">OTP Verification</h2>

            <div className="flex flex-col gap-2 w-[503px]">
                <label className="text-[14px] font-normal leading-4 font-family-rubik text-[#6A7078]/80">
                    Mobile Number <span className="text-red-500">*</span>
                </label>

                <div className="flex gap-4">
                    <button
                        type="button"
                        className="flex items-center justify-between w-[93px] h-[52px] px-3 border border-[#E6E8EC] rounded-xl bg-white focus:outline-none focus:border-[#006CFF] hover:border-gray-300 transition-colors"
                    >
                        <span className="text-base">🇺🇸</span>
                        <span className="text-[16px] text-[#232A34] font-medium">+1</span>
                        <ChevronDown className="w-4 h-4 text-[#6A7078]" />
                    </button>

                    <input
                        type="tel"
                        placeholder="8143989239"
                        value={mobileNumber}
                        onChange={(e) => onChangeMobileNumber(e.target.value)}
                        className="flex-1 h-[52px] px-4 border border-[#E6E8EC] rounded-xl bg-white text-[16px] text-[#232A34] placeholder:text-[#A0A4AB] focus:outline-none focus:border-[#006CFF] focus:ring-1 focus:ring-[#006CFF] transition-all"
                    />
                </div>
            </div>
        </div>
    );
}
