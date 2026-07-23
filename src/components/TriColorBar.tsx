export function TriColorBar() {
  return (
    <div className="flex h-[3px] w-full">
      <div className="h-full flex-1 bg-primary" />
      <div className="h-full flex-1" style={{ backgroundColor: "#FF4B2B" }} />
      <div className="h-full flex-1" style={{ backgroundColor: "#27D17F" }} />
    </div>
  );
}
