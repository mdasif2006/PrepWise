function StatCard({
  icon,
  title,
  value,
  color,
}) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "20px",
        padding: "25px",
        boxShadow:
          "0 10px 25px rgba(0,0,0,0.08)",
      }}
    >
      <div
        style={{
          color,
          marginBottom: "15px",
        }}
      >
        {icon}
      </div>

      <h4>{title}</h4>

      <h2>{value}</h2>
    </div>
  );
}

export default StatCard;