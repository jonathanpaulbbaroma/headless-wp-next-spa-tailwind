
export default function Card({ children, className = '' }){
  return <div className={`p-4 rounded shadow-sm bg-white ${className}`}>{children}</div>;
}
