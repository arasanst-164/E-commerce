function PaymentPage() {
  const handlePayment = () => {
    alert("Payment Successful ✅");
  };

  return (
    <div className="p-5 max-w-md mx-auto">
      <h1 className="text-2xl mb-3">💳 Payment</h1>

      <input placeholder="Card Number" className="border p-2 w-full mb-2" />
      <input placeholder="Expiry Date" className="border p-2 w-full mb-2" />
      <input placeholder="CVV" className="border p-2 w-full mb-2" />

      <button
        onClick={handlePayment}
        className="bg-green-600 text-white w-full p-2"
      >
        Pay Now
      </button>
    </div>
  );
}

export default PaymentPage;