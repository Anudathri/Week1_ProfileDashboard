function StatusPanel({ status, changeStatus }) {
  return (
    <div className="card">
      <h3>Status: <span className={status.toLowerCase()}>{status}</span></h3>
      <button onClick={changeStatus}>
        Change Status
      </button>
    </div>
  );
}

export default StatusPanel;
