function ResultCard({ title, content }) {
  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "10px",
        marginTop: "20px",
        boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      <h2>{title}</h2>

      <pre
        style={{
          whiteSpace: "pre-wrap",
        }}
      >
        {content}
      </pre>
    </div>
  );
}

export default ResultCard;