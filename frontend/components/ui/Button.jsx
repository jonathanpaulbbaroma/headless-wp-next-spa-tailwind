
export default function Button({ children, className = '', ...props }){
  return (
    <button className={`px-4 py-2 rounded inline-block bg-blue-600 text-white hover:opacity-90 ${className}`} {...props}>{children}</button>
  );
}
