export default function Loader({ text = "Loading..." }) {
  return <p className="animate-pulse text-sm text-slate-500">{text}</p>;
}
