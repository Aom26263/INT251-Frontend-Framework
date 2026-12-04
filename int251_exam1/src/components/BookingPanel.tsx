export default function BookingPanel() {
  // let bookingItems = <p className="booking-empty-message">No tickets booked yet</p>
  let bookingItems = (
    <div className="booking-item">
      <div className="booking-item-header">
        <span className="booking-item-title">Iron Vanguard</span>
        <span className="booking-item-showtime">Showtime: 10:00</span>
      </div>
      <div className="booking-item-controls">
        <span className="seat-no">A1</span>
        <span className="seat-price">180 THB</span>
        <button className="cancel-btn">Cancel Ticket</button>
      </div>
    </div>
  );

  return (
    <div className="booking-panel">
      <h2 className="booking-panel-title">Your Booking</h2>
      <div className="booking-item-list">{bookingItems}</div>
      <div className="booking-total">
        <span>Total</span>
        <span>0 THB</span>
      </div>
      <button className="pay-btn">Pay</button>
    </div>
  );
}
