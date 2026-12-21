export default function Header() {
  return (
    <header className="top">
      <div className="brand">
        <div className="logo">G</div>
        <div>
          <b>Gharsaaj Contractor</b>
          <small>Mobile app · 24 screens</small>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <div className="seg" id="roles" role="group" aria-label="Role">
          <button data-role="designer">Designer</button>
          <button data-role="client">Client</button>
          <button data-role="contractor" className="on">Contractor</button>
        </div>
        <div className="seg" id="modes" role="group" aria-label="View">
          <button data-mode="gallery" className="on">All 24</button>
          <button data-mode="proto">Interactive</button>
        </div>
      </div>
    </header>
  );
}
