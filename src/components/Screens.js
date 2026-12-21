// Empty containers. The screen markup inside them is drawn by src/lib/app.js.
export default function Screens() {
  return (
    <>
      <nav className="pills" id="cats" aria-label="Categories" suppressHydrationWarning />
      <main className="grid" id="grid" suppressHydrationWarning />
      <section className="proto" id="proto" suppressHydrationWarning>
        <aside className="side" id="side" />
        <div id="pm" />
      </section>
      <div className="toast" id="toast" role="status" />
    </>
  );
}
