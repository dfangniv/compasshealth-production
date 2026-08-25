const legendItems = [
  { label: 'Western Drug', color: '#e54ed0' },
  { label: 'Protein', color: '#fff13a' },
  { label: 'Disease', color: '#c21c38' },
  { label: 'UMLS Symptom', color: '#76fffb' },
  { label: 'Herb', color: '#cdaa7d' },
  { label: 'Herb Ingredient', color: '#161616' },
  { label: 'TCM Formula', color: '#99ff99' },
  { label: 'TCM Syndrome', color: '#74b5e6' },
  { label: 'TCM Symptom', color: '#1983c9' },
  { label: 'CP Symptom', color: '#ffaa7c' },
]

export default function NodeList() {
  return (
    <ul className="node-legend-list" aria-label="Knowledge graph node legend">
      {legendItems.map(({ label, color }) => (
        <li key={label} className="node-legend-item">
          <span
            className="node-legend-swatch"
            style={{ backgroundColor: color }}
            aria-hidden="true"
          />
          <span>{label}</span>
        </li>
      ))}
    </ul>
  )
}
