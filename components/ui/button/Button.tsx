import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode
    variant?: ButtonVariant
    size?: ButtonSize
    isLoading?: boolean
    leftIcon?: ReactNode
    rightIcon?: ReactNode
}

const variantStyles: Record<ButtonVariant, string> = {
    // رنگ اصلی پروژه (سبز جنگلی / سیج تیره)
    primary:
        'bg-primary text-primary-fg hover:bg-primary-hover active:scale-[0.98] shadow-sm',

    // دکمه ثانویه (سطح روشن با تم خاکستری نرم)
    secondary:
        'bg-surface-muted text-text-main hover:bg-border-main active:scale-[0.98]',

    // دکمه حاشیه‌دار مینیمال
    outline:
        'border border-border-main bg-transparent text-text-main hover:bg-surface-muted hover:border-border-strong active:scale-[0.98]',

    // دکمه بدون پس‌زمینه (متنی)
    ghost:
        'bg-transparent text-text-muted hover:text-text-main hover:bg-surface-muted',

    // دکمه عملیات خطرناک (حذف تسک و ...)
    danger:
        'bg-status-danger text-white hover:opacity-90 active:scale-[0.98] shadow-sm',
}

const sizeStyles: Record<ButtonSize, string> = {
    sm: 'h-8 px-3 text-xs gap-1.5 rounded-lg',
    md: 'h-10 px-4 text-sm gap-2 rounded-xl',
    lg: 'h-12 px-6 text-base gap-2.5 rounded-xl font-semibold',
}

export default function Button({
                                   children,
                                   variant = 'primary',
                                   size = 'md',
                                   isLoading = false,
                                   leftIcon,
                                   rightIcon,
                                   disabled,
                                   className = '',
                                   ...props
                               }: ButtonProps) {
    const isDisabled = disabled || isLoading

    return (
        <button
            disabled={isDisabled}
            className={`
        inline-flex items-center justify-center font-medium transition-all duration-150 select-none cursor-pointer
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2
        disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${className}
      `}
            {...props}
        >
            {/* اسپینر لودینگ هماهنگ با سایز دکمه */}
            {isLoading ? (
                <svg
                    className="animate-spin h-4 w-4 shrink-0"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                >
                    <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                    />
                    <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                </svg>
            ) : (
                leftIcon && <span className="shrink-0">{leftIcon}</span>
            )}

            <span>{children}</span>

            {!isLoading && rightIcon && (
                <span className="shrink-0">{rightIcon}</span>
            )}
        </button>
    )
}
