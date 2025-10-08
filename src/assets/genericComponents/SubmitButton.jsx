// components/SignIn/SubmitButton.jsx
import { useFormStatus } from 'react-dom';
import { LoaderCenter } from "../../assets/genericComponents/Loader";

export function SubmitButton() {
    const { pending } = useFormStatus();

    return (
        <button
            type="submit"
            disabled={pending}
            className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600      
  hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
            {pending ? <LoaderCenter /> : "Sign in"}
        </button>
    );
}