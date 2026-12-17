import { useId, type TextareaHTMLAttributes } from 'react'

type FormTextareaProps = Omit<
    TextareaHTMLAttributes<HTMLTextAreaElement>,
    'name' | 'title'
> & {
    name: string
    title: string
}

export default function FormTextarea({
                                         name,
                                         title,
                                         id,
                                         rows = 4,
                                         className = '',
                                         ...textareaProps
                                     }: FormTextareaProps) {
    const generatedId = useId()
    const textareaId = id ?? generatedId

    return (
        <div>
            <label
                htmlFor={textareaId}
                className="mb-1 block text-start text-sm font-medium text-text-main"
            >
                {title}
            </label>

            <textarea
                {...textareaProps}
                id={textareaId}
                name={name}
                rows={rows}
                className={`block w-full resize-y rounded-lg border border-border-main bg-surface px-3 py-2 text-start text-text-main placeholder:text-text-subtle focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 ${className}`}
            />
        </div>
    )
}
