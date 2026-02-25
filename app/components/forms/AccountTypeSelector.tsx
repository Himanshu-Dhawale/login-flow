'use client';

import { User, Briefcase, Check } from 'lucide-react';

type AccountType = 'personal' | 'business';

interface AccountTypeSelectorProps {
  value: AccountType;
  onChange: (value: AccountType) => void;
}

export function AccountTypeSelector({ value, onChange }: AccountTypeSelectorProps) {
  const options = [
    {
      id: 'personal',
      title: 'Personal',
      icon: User,
    },
    {
      id: 'business',
      title: 'Business',
      icon: Briefcase,
    },
  ] as const;

  return (
    <div className="flex flex-col gap-4">
      {options.map((option) => {
        const isSelected = value === option.id;
        const Icon = option.icon;

        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(option.id)}
            className={`w-full h-[72px] px-6 rounded-xl border flex items-center justify-between transition-colors bg-white ${
              isSelected
                ? 'border-[#006CFF] shadow-[0_0_0_1px_rgba(0,108,255,0.2)]'
                : 'border-[#E6E8EC] hover:border-gray-200'
            }`}
          >
            <div className="flex items-center gap-4">
              <Icon
                className={`w-[22px] h-[22px] ${isSelected ? 'text-[#006CFF]' : 'text-[#232A34]'}`}
              />
              <span
                className={`text-[16px] font-medium ${
                  isSelected ? 'text-[#006CFF]' : 'text-[#232A34]'
                }`}
              >
                {option.title}
              </span>
            </div>
            {isSelected && (
              <div className="w-6 h-6 rounded-full bg-[#006CFF] flex items-center justify-center">
                <Check className="w-4 h-4 text-white" strokeWidth={3} />
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}
