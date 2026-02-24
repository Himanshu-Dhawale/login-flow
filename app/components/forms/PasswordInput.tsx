'use client';

import { EyeOff, Eye } from 'lucide-react';
import { useState } from 'react';



export function PasswordInput() {
    const [showPassword1, setShowPassword1] = useState(false);
    const [showPassword2, setShowPassword2] = useState(false);

    return (
        <div className="flex flex-col">
            <h2 className="text-[24px] font-bold text-[#132C4A] mb-8">
                Create Password for your account
            </h2>

            <div className="flex flex-col gap-[76px]">
                <div className="flex flex-col gap-2 w-[516px]">
                    <label className="font-['Rubik'] text-[18px] font-normal leading-[16px] text-[#8292A1]/80">
                        Enter new password
                    </label>
                    <div className="relative">
                        <input
                            type={showPassword1 ? "text" : "password"}
                            placeholder="Enter new password"
                            className="w-[516px] h-[52px] px-4 border border-[#E6E8EC] rounded-xl bg-white text-[16px] text-[#232A34] placeholder:text-[#A0A4AB] focus:outline-none focus:border-[#006CFF] focus:ring-1 focus:ring-[#006CFF] transition-all pr-12"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword1(!showPassword1)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A0A4AB] hover:text-[#6A7078] transition-colors"
                        >
                            {showPassword1 ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                        </button>
                    </div>
                    <span className="text-[12px] text-[#A0A4AB]">
                        Must be atleast 8 characters
                    </span>
                </div>

                <div className="flex flex-col gap-2 w-[516px]">
                    <label className="font-['Rubik'] text-[18px] font-normal leading-[16px] text-[#8292A1]/80">
                        Confirm password
                    </label>
                    <div className="relative">
                        <input
                            type={showPassword2 ? "text" : "password"}
                            placeholder="Confirm password"
                            className="w-[516px] h-[52px] px-4 border border-[#E6E8EC] rounded-xl bg-white text-[16px] text-[#232A34] placeholder:text-[#A0A4AB] focus:outline-none focus:border-[#006CFF] focus:ring-1 focus:ring-[#006CFF] transition-all pr-12"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword2(!showPassword2)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A0A4AB] hover:text-[#6A7078] transition-colors"
                        >
                            {showPassword2 ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                        </button>
                    </div>
                    <span className="text-[12px] text-[#A0A4AB]">
                        Both passwords must match
                    </span>
                </div>
            </div>
        </div>
    );
}
