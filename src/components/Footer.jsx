export default function Footer({ index, onPrev, onNext, onHome }) {
  return (
    <div className="h-14 border-t flex items-center justify-between px-4 text-gray-600">
      <button onClick={onHome}>🏠</button>
      <div className="flex items-center gap-3">
        <button disabled={index === 0} onClick={onPrev}>{"<"}</button>
        <span>{index + 1} of 4</span>
        <button disabled={index === 3} onClick={onNext}>{">"}</button>
      </div>
      <div />
    </div>
  );
}