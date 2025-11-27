import { useState } from "react";
import "./App.css";
import PasswordState from "./password-gen";

function App() {
  const [Password, setPassword] = useState("");
  const [Length, setLength] = useState(10);
  const [includeUppercase, setIncludeUppercase] = useState(false);
  const [includeLowercase, setIncludeLowercase] = useState(false);
  const [includeNumbers, setIncludeNumbers] = useState(false);
  const [includeSymbols, setIncludeSymbols] = useState(false);
  const [strength, setStrength] = useState("");
  const [copyPassword, setCopyPassword] = useState(false);

  const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
  const NUMBERS = "0123456789";
  const SYMBOLS = "!@#$%^&*()_+-={}[]|:;<>,.?/";
  const copyToClipboard = () => {
    if (!Password) return;
    navigator.clipboard.writeText(Password);
    setCopyPassword(true);
    setTimeout(() => setCopyPassword(false), 1500);
  };

  function PasswordGenerator() {
    let character = "";
    if (includeUppercase) {
      character += UPPERCASE;
    }
    if (includeLowercase) {
      character += LOWERCASE;
    }
    if (includeNumbers) {
      character += NUMBERS;
    }
    if (includeSymbols) {
      character += SYMBOLS;
    }
    if (!character) {
      return;
    }
    let Password = "";
    for (let i = 0; i < Length; i++) {
      const randomIndex = Math.floor(Math.random() * character.length);
      Password += character[randomIndex];
    }
    setPassword(Password);
    calculateStrength(Password);
    function calculateStrength(Password) {
      let typeCount = 0;
      if (/[A-Z]/.test(Password)) typeCount++;
      if (/[a-z]/.test(Password)) typeCount++;
      if (/[0-9]/.test(Password)) typeCount++;
      if (/[!@#$%^&*()_+\-={}[\]|:;<>.,?/]/.test(Password)) typeCount++;
      if (Password.length < 8 || typeCount <= 2) {
        setStrength("weak");
      } else if (
        (Password.length >= 8 && Password.length < 12) ||
        typeCount === 3
      ) {
        setStrength("medium");
      } else {
        setStrength("strong");
      }
    }
  }

  return (
    <div className="app-container">
      <div className="main">
        <header>
          <h1>Password Generator</h1>
        </header>
        <PasswordState
          password={Password}
          setPassword={setPassword}
          length={Length}
          setLength={setLength}
          includeUppercase={includeUppercase}
          setIncludeUppercase={setIncludeUppercase}
          includeLowercase={includeLowercase}
          setIncludeLowercase={setIncludeLowercase}
          includeNumbers={includeNumbers}
          setIncludeNumbers={setIncludeNumbers}
          includeSymbols={includeSymbols}
          setIncludeSymbols={setIncludeSymbols}
          strength={strength}
          PasswordGenerator={PasswordGenerator}
          copyToClipboard={copyToClipboard}
          copyPassword={copyPassword}
        />
      </div>
    </div>
  );
}
export default App;
