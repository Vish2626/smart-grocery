// Highlighted box that shows the total shopping amount
function TotalBox({ total, count }) {
  return (
    <div className="total-box">
      <div>
        <p className="total-label">Total Shopping Amount</p>
        <p className="total-amount">₹ {total.toFixed(2)}</p>
      </div>
      <div className="total-count">{count} item(s)</div>
    </div>
  );
}

export default TotalBox;
