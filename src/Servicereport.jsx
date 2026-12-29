function ServiceReport() {
  const printReport = () => {
    window.print();
  };

  return (
    <div>
      <h1>NEW CARS SPA</h1>

      <h2>CAR SERVICE REPORT</h2>

      <p>Driver Name: __________________</p>
      <p>Mobile Number: ________________</p>
      <p>Address: ______________________</p>
      <p>Car Number: ___________________</p>
      <p>Car Model: ____________________</p>

      <h3>Required Services</h3>

      <p>Oil Change</p>
      <p>AC Service</p>

      <h3>Services Completed</h3>

      <p>Oil Change ✓</p>
      <p>AC Service ✓</p>

      <p>
        Date: {new Date().toLocaleDateString()}
      </p>

      <button onClick={printReport}>
        Print Report
      </button>
    </div>
  );
}

export default ServiceReport;