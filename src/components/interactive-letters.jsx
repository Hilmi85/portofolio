function InteractiveLetters({ text, className = "" }) {
  const tokens = String(text).match(/\s+|[^\s]+/gu) || [];

  return (
    <span className={`interactive-letters ${className}`} aria-hidden="true">
      {tokens.map((token, tokenIndex) => {
        if (/^\s+$/u.test(token)) {
          return (
            <span className="interactive-letters__space" key={`space-${tokenIndex}`}>
              {token}
            </span>
          );
        }

        return (
          <span className="interactive-letters__word" key={`word-${tokenIndex}`}>
            {Array.from(token).map((letter, letterIndex) => (
              <span className="interactive-letters__char" key={`${tokenIndex}-${letterIndex}`}>
                {letter}
              </span>
            ))}
          </span>
        );
      })}
    </span>
  );
}

export default InteractiveLetters;
