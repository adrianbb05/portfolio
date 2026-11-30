type Language = { code: string; name: string; level: string };

export function LanguageOverview({
  languages,
  label,
}: {
  languages: readonly Language[];
  label: string;
}) {
  return (
    <div className="language-panel">
      <h3 id="language-overview-title">{label}</h3>
      <ul className="language-overview" aria-labelledby="language-overview-title">
        {languages.map((language) => (
          <li className="language-item" key={language.code}>
            <strong>{language.name}</strong>
            <span>{language.level}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
