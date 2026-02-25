'use client';

interface NameInputProps {
    firstName: string;
    lastName: string;
    onChangeFirstName: (value: string) => void;
    onChangeLastName: (value: string) => void;
}

export function NameInput({ firstName, lastName, onChangeFirstName, onChangeLastName }: NameInputProps) {
    return (
        <div className="flex flex-col">
            <h2 className="text-[24px] font-bold text-[#132C4A] mb-8">What is your name?</h2>

            <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2 w-[516px]">
                    <label className="font-family-rubik text-[18px] font-normal leading-[16px] text-[#8292A1]/80">
                        First Name
                    </label>
                    <input
                        type="text"
                        placeholder="Oliver"
                        value={firstName}
                        onChange={(e) => onChangeFirstName(e.target.value)}
                        className="w-full h-[52px] px-4 border border-[#EFF1F5] rounded-xl bg-white text-[16px] text-[#232A34] placeholder:text-[#EFF1F5] focus:outline-none focus:border-[#006CFF] focus:ring-1 focus:ring-[#006CFF] transition-all"
                    />
                </div>

                <div className="flex flex-col gap-2 w-[516px]">
                    <label className="font-family-rubik text-[18px] font-normal leading-[16px] text-[#8292A1]/80">
                        Last Name
                    </label>
                    <input
                        type="text"
                        placeholder="Last Name"
                        value={lastName}
                        onChange={(e) => onChangeLastName(e.target.value)}
                        className="w-full h-[52px] px-4 border border-[#EFF1F5] rounded-xl bg-white text-[16px] text-[#232A34] placeholder:text-[#EFF1F5] focus:outline-none focus:border-[#006CFF] focus:ring-1 focus:ring-[#006CFF] transition-all"
                    />
                </div>
            </div>
        </div>
    );
}
