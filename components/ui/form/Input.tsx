import type { InputHTMLAttributes } from 'react'

type FormInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'name'> & {
    name: string
    title: string
}

export default function FormInput({
                                      name,
                                      title,
                                      id = name,
                                      className = '',
                                      ...inputProps
                                  }: FormInputProps) {
    return (
        <div>
            <label
                htmlFor={id}
                className="mb-1 block text-start text-sm font-medium text-text-main"
            >
                {title}
            </label>

            <input
                {...inputProps}
                id={id}
                name={name}
                className={`block w-full rounded-lg border border-border-main bg-surface px-3 py-2 text-start text-text-main placeholder:text-text-subtle focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 ${className}`}
            />
        </div>
    )
}

