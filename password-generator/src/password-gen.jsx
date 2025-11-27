function PasswordState({
  password,
  length,
  setLength,
  includeUppercase,
  setIncludeUppercase,
  includeLowercase,
  setIncludeLowercase,
  includeNumbers,
  setIncludeNumbers,
  includeSymbols,
  setIncludeSymbols,
  strength,
  PasswordGenerator,
  copyPassword,
  copyToClipboard,
}) {
  return (
    <div className="controls">
      <input
        type="text"
        value={password}
        placeholder="PASSWORD"
        className="input"
        readOnly
      />

      <button
        onClick={copyToClipboard}
        disabled={!password}
        className={`copy-btn ${copyPassword ? "copied" : ""}`}
      >
        {copyPassword ? "Copied!" : "Copy"}
      </button>

      <label>
        Password length: {length}
        <input
          type="range"
          min="4"
          max="24"
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
        />
      </label>

      <label>
        <input
          type="checkbox"
          checked={includeUppercase}
          onChange={(e) => setIncludeUppercase(e.target.checked)}
        />
        Uppercase
      </label>

      <label>
        <input
          type="checkbox"
          checked={includeLowercase}
          onChange={(e) => setIncludeLowercase(e.target.checked)}
        />
        Lowercase
      </label>

      <label>
        <input
          type="checkbox"
          checked={includeNumbers}
          onChange={(e) => setIncludeNumbers(e.target.checked)}
        />
        Numbers
      </label>

      <label>
        <input
          type="checkbox"
          checked={includeSymbols}
          onChange={(e) => setIncludeSymbols(e.target.checked)}
        />
        Symbols
      </label>

      <div className="strength-indicator">
        Strength:{" "}
        <span
          style={{
            color:
              strength === "weak"
                ? "red"
                : strength === "medium"
                ? "orange"
                : "green",
          }}
        >
          {strength.toUpperCase()}
        </span>
      </div>

      <button className="generate-btn" onClick={PasswordGenerator}>
        Generate Password
      </button>
    </div>
  );
}
export default PasswordState;
