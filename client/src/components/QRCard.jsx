import { QRCodeCanvas } from "qrcode.react";

export default function QRCard() {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) return <p>No user found</p>;

  const qrData = user._id;

  return (
    <div className="qr-card">
      <QRCodeCanvas
        value={qrData}
        size={220}
        level="H"
        includeMargin={true}
      />
      <h3>{user.name}</h3>
      <p>Tourist ID: {user._id}</p>
    </div>
  );
}