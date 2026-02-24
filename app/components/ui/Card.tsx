interface CardProps {
    children: React.ReactNode;
    className?: string;
}

export function Card({ children, className = '' }: CardProps) {
    return (
        <div className={`rounded-lg bg-white p-8 shadow-md ${className}`}>
            {children}
        </div>
    );
}
