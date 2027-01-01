export default function Button({ children, className = '', ...props }) {
  return (
    <button
      className={`rounded-md bg-brown px-6 py-2.5 text-sm font-semibold text-white hover:opacity-90 ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
