import { Check, ShieldCheck } from 'lucide-react';

type AccountType = 'personal' | 'business';

interface SuccessModalProps {
    accountType: AccountType;
    email?: string;
    name: string;
    mobileNumber: string;
}

export function SuccessModal({ accountType, email, name, mobileNumber }: SuccessModalProps) {
    const formattedAccountType = accountType === 'business' ? 'Business' : 'Personal';
    const displayEmail = email && email.trim().length > 0 ? email : '—';
    const displayName = name && name.trim().length > 0 ? name : '—';
    const displayMobile = mobileNumber && mobileNumber.trim().length > 0 ? mobileNumber : '—';

    return (
        <div className="fixed inset-0 bg-[#0F172A]/80 flex items-center justify-center z-50 transition-opacity">
            <div className="bg-white rounded-[16px] w-[479px] pt-[35px] pb-[35px] px-[24px] flex flex-col items-center shadow-2xl gap-[32px] animate-in fade-in zoom-in-95 duration-200">
                <div className="w-14 h-14 rounded-full border-2 border-[#006CFF] flex items-center justify-center mb-6">
                    <Check className="w-7 h-7 text-[#006CFF]" strokeWidth={2.5} />
                </div>

                <h2 className="text-[24px] font-bold text-[#132C4A] mb-2">You're all set!</h2>
                <p className="text-[#6A7078] text-[14px] mb-8">Here's a quick summary of your account details</p>

                <div className="w-full bg-[#FAFAFA] rounded-2xl p-6 flex flex-col gap-4 mb-6">
                    <div className="flex justify-between items-center">
                        <span className="text-[14px] text-[#6A7078]">Account Type</span>
                        <span className="text-[14px] font-medium text-[#132C4A]">{formattedAccountType}</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-[14px] text-[#6A7078]">Email</span>
                        <span className="text-[14px] font-medium text-[#132C4A]">{displayEmail}</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-[14px] text-[#6A7078]">Name</span>
                        <span className="text-[14px] font-medium text-[#132C4A]">{displayName}</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-[14px] text-[#6A7078]">Mobile Number</span>
                        <span className="text-[14px] font-medium text-[#132C4A]">{displayMobile}</span>
                    </div>
                </div>

                <div className="flex items-center gap-2 mb-8">
                    <ShieldCheck className="w-5 h-5 text-[#22C55E]" />
                    <span className="text-[12px] text-[#A0A4AB]">Your account is secured with bank grade security</span>
                </div>

                <button
                    className="w-full h-[52px] rounded-[29px] bg-[#006CFF] text-white text-[16px] font-medium hover:bg-[#0053C7] transition-all shadow-md hover:shadow-lg active:scale-[0.98]"
                    onClick={() => window.location.reload()}
                >
                    Go To Dashboard
                </button>
            </div>
        </div>
    );
}
