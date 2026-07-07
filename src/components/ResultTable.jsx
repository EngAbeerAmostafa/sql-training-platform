export default function ResultTable({ result }) {
  if (!result.length) return null;

  const table = result[0];

  return (
    <table border="1" cellPadding="10">
      <thead>
        <tr>
          {table.columns.map((col) => (
            <th key={col}>{col}</th>
          ))}
        </tr>
      </thead>

      <tbody>
        {table.values.map((row, index) => (
          <tr key={index}>
            {row.map((cell, i) => (
              <td key={i}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}