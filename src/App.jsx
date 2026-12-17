import { useState } from "react";
const messages = [
  "Learn React ",
  "Apply for the jobs",
  "Invest your new income",
];
const orders = [
  { order: "You have ordered Pizza and a couple of Eggs with cola Drink!" },
  { order: "You have order a couple of rice and dozens of soup!" },
];
export default function App() {
  return (
    <div className="App">
      <h1>React Steps</h1>
      <Steps />
    </div>
  );
}

export function Steps() {
  const [orderNumber, setOrderNumber] = useState(0);
  const [isOpen, setIsOpen] = useState(true);
  const [step, setStep] = useState(1);
  function nextOrder() {
    if (orderNumber < orders.length - 1) setOrderNumber(orderNumber + 1);
    else setOrderNumber(0);
  }
  function nextStep() {
    if (step < 3) {
      setStep((s) => s + 1);
    }
  }
  function prevStep() {
    if (step > 1) {
      setStep((s) => s - 1);
    }
  }
  return (
    <div>
      <div className="top-header">
        <button
          style={{
            backgroundColor: "darkred",
            color: "white",
            padding: "10px",
            borderRadius: "5px",
          }}
          onClick={nextOrder}
        >
          Order Something!
        </button>
        <p
          style={{
            align: "center",
            fontSize: "18px",
            color: "darkblue",
            fontWeight: "bold",
          }}
        >
          {orders[orderNumber].order}
        </p>
      </div>
      <div>
        <button
          className="close"
          onClick={() => setIsOpen((isOpen) => !isOpen)}
        >
          &times;
        </button>
        {isOpen && (
          <div className="steps">
            <div className="numbers">
              <div className={step >= 1 ? "active" : ""}>1</div>
              <div className={step >= 2 ? "active" : ""}>2</div>
              <div className={step >= 3 ? "active" : ""}>3</div>
            </div>
            <p className="message">
              Step {step} : {messages[step - 1]}
            </p>
            <div className="buttons">
              <button
                style={{ backgroundColor: "#7950f2", color: "#fff" }}
                onClick={prevStep}
              >
                Previous
              </button>
              <button
                style={{ backgroundColor: "#7950f2", color: "#fff" }}
                onClick={nextStep}
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
