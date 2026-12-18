import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import KeyTag from "../../components/KeyTag";
import api from "../../api/axios";

const MyAllocation = () => {
  const [allocation, setAllocation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/allocations/me")
      .then((res) => setAllocation(res.data.allocation))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Layout>
      <div className="page-header">
        <div>
          <span className="eyebrow">Allocation Status</span>
          <h1>My Room</h1>
        </div>
      </div>

      {loading ? (
        <p className="muted">Loading...</p>
      ) : allocation ? (
        <div className="grid grid-2">
          <KeyTag
            hostelName={allocation.roomId?.hostelId?.name}
            roomNumber={allocation.roomId?.roomNumber}
            roommates={allocation.roommates}
            matchScore={allocation.aiMatchScore}
          />
          <div className="panel">
            <h3 style={{ marginBottom: 16 }}>Details</h3>
            <p><strong>Room type:</strong> {allocation.roomId?.roomType}</p>
            <p><strong>Floor:</strong> {allocation.roomId?.floorNumber}</p>
            <p><strong>Allocated on:</strong> {new Date(allocation.allocationDate).toLocaleDateString()}</p>
            <p><strong>Check-in status:</strong> {allocation.checkInStatus}</p>
            {allocation.aiMatchReasoning && (
              <>
                <h3 style={{ margin: "16px 0 8px" }}>Why this match?</h3>
                <p className="muted">{allocation.aiMatchReasoning}</p>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="panel empty-state">
          <div className="empty-icon">🔑</div>
          <p>No room allocated yet. Submit an application to get started.</p>
        </div>
      )}
    </Layout>
  );
};

export default MyAllocation;
