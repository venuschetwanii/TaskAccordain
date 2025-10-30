import React from "react";
import "./App.css";

export default function App() {
  const [selectedItemId, setSelectedItemId] = React.useState(null);
  const handleItemClick = (id) => {
    setSelectedItemId(id);
    if (selectedItemId === id) {
      setSelectedItemId(null);
    }
  };

  const data = [
    {
      heading: "Esim FAQ",
      faqid: "esim-what",
      faqtitle: "What is an eSIM?",
      faqcontent:
        "An eSIM (embedded SIM) is a digital SIM card built directly into your device. It allows you to activate cellular plans digitally without needing a physical SIM card.",
    },
    {
      faqid: "esim-devices",
      faqtitle: "Which devices support eSIM?",
      faqcontent:
        "Many modern smartphones support eSIM, including recent iPhone models (iPhone XS and newer), Google Pixel phones, Samsung Galaxy devices, and select iPads.",
    },
    {
      faqid: "esim-dual",
      faqtitle: "Can I use both eSIM and physical SIM simultaneously?",
      faqcontent:
        "Yes, most eSIM-compatible devices support Dual SIM functionality, allowing you to use both an eSIM and a physical SIM card at the same time.",
    },
    {
      faqid: "esim-activation",
      faqtitle: "How do I activate an eSIM?",
      faqcontent:
        "To activate an eSIM, you typically scan a QR code provided by your carrier or enter the activation details manually in your device settings.",
    },
    {
      faqid: "esim-benefits",
      faqtitle: "What are the advantages of using an eSIM?",
      faqcontent:
        "eSIMs offer several benefits: easy switching between carriers, no physical SIM card needed, ability to store multiple profiles, and environmentally friendly.",
    },
  ];
  return (
    <div className="App">
      <h2>Esim FAQ</h2>
      {data.map((item) => (
        <div key={item.faqid}>
          <div>
            <button
              className="accordian-header"
              onClick={() => handleItemClick(item.faqid)}
            >
              {item.faqtitle}
            </button>
          </div>
          {selectedItemId === item.faqid && (
            <div className="accordian-content">
              <p>{item.faqcontent}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
