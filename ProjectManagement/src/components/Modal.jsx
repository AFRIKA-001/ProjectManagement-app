import { createPortal } from "react-dom";
import { forwardRef, useImperativeHandle, useRef } from "react";


const Modal = forwardRef(function Modal({ children }, ref) {
    const dialog = useRef();
    useImperativeHandle(ref, () => {

        return {
            open() {
                dialog.current.showModal();
            }
        }

    })
    return (

        createPortal(
            <dialog ref={dialog}  className="backdrop:bg-stone-900/90 h-[15rem] w-[40rem] bg-slate-200 rounded-lg">
                {children}
                <form className="flex justify-end pt-[3rem] px-[3rem]" method="dialog">
                    <button className="text-xl h-[2rem] w-[4rem]  rounded-sm  hover:bg-stone-900 hover:text-white active:bg-slate-600 bg-slate-500">
                        Close
                    </button>
                </form>
            </dialog>,
            document.getElementById('modal-root')

        )
    )
});
export default Modal;
