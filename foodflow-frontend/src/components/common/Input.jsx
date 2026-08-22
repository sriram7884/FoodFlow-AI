function Input({
    label,
    type = "text",
    placeholder,
    value,
    onChange,
    disabled = false,
    required = false
}) {

    return (

        <div className="flex flex-col gap-2">

            {

                label && (

                    <label className="text-sm font-semibold text-slate-700">

                        {label}

                    </label>

                )

            }

            <input
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                disabled={disabled}
                required={required}
                className="
                    w-full
                    px-4
                    py-3
                    rounded-xl
                    border
                    border-gray-300
                    bg-white
                    text-slate-800
                    placeholder:text-gray-400
                    focus:outline-none
                    focus:ring-2
                    focus:ring-orange-500
                    focus:border-orange-500
                    transition-all
                    duration-200
                    disabled:bg-gray-100
                    disabled:cursor-not-allowed
                "
            />

        </div>

    );

}

export default Input;