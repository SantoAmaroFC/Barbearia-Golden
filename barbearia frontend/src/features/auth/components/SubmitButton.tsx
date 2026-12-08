interface SubmitButtonProps {
  loading: boolean;
  label: string;
  loadingLabel: string;
}

export default function SubmitButton({
  loading,
  label,
  loadingLabel,
}: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="mt-8 w-full cursor-pointer rounded-full bg-gold py-3 font-semibold text-[#171510] shadow-brand transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 disabled:opacity-60"
    >
      {loading ? loadingLabel : label}
    </button>
  );
}
