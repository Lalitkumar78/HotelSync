// Signature component: renders an allocation as a physical hostel key tag
const KeyTag = ({ hostelName, roomNumber, roommates = [], matchScore }) => (
  <div className="key-tag">
    <div className="tag-hostel">{hostelName || "Hostel"}</div>
    <div className="tag-room">{roomNumber || "—"}</div>
    <div className="tag-roster">
      {roommates.length === 0 && <span className="muted">No roommates yet</span>}
      {roommates.map((rm) => (
        <span key={rm._id || rm}>{rm.fullName || rm}</span>
      ))}
    </div>
    {typeof matchScore === "number" && (
      <div className="tag-match">AI compatibility match: {matchScore}%</div>
    )}
  </div>
);

export default KeyTag;
