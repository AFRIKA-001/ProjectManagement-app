export default function Input({ label, istextarea, ...props }, ref) {
    const classes = "w-full  border-2 border-stone-300 rounded-sm bg-stone-400  focus:border-stone-900 mb-0";
    return (

        <><div>

            <p className="flex flex-col m-4 gap-2  ">

                <label className="font-bold uppercase text-stone-50 text-sm">
                    {label}
                </label>
                {istextarea ? <textarea ref={ref}
                    className={classes} {...props} />
                    : <input ref={ref} className={classes} type="text" {...props} />}
            </p>
        </div>
        </>
    );

}