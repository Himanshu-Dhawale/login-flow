'use client';

import { useState, useRef, KeyboardEvent } from 'react';

export function OTPInput() {
    const [otp, setOtp] = useState(['', '', '', '']);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    const handleChange = (index: number, value: string) => {
        if (value.length > 1) {
            value = value[value.length - 1];
        }

        if (!/^\d*$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Move to next input if there's a value
        if (value !== '' && index < 3) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    return (
        <div className="flex flex-col">
            <h2 className="text-[24px] font-bold text-[#132C4A] mb-8">OTP Verification</h2>

            <div className="flex flex-col gap-6">
                <div>
                    <p className="text-[#A0A4AB] text-[14px] mb-4">
                        An OTP has been sent to your mobile number
                    </p>

                    <div className="flex gap-4">
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                ref={(el) => {
                                    inputRefs.current[index] = el;
                                }}
                                type="text"
                                inputMode="numeric"
                                value={digit}
                                onChange={(e) => handleChange(index, e.target.value)}
                                onKeyDown={(e) => handleKeyDown(index, e)}
                                className="w-16 h-16 border border-[#E6E8EC] rounded-xl text-center text-[20px] font-semibold text-[#232A34] focus:outline-none focus:border-[#006CFF] focus:ring-1 focus:ring-[#006CFF] transition-all"
                                maxLength={1}
                            />
                        ))}
                    </div>
                </div>

                <p className="text-[14px] text-[#6A7078]">
                    Did not receive OTP? <button type="button" className="text-[#006CFF] font-medium hover:underline">Resend OTP</button>
                </p>
            </div>
        </div>
    );
}
