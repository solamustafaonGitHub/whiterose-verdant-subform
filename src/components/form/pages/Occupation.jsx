export default function Occupation({ data, updateField }) {
  return (
    <>
      <h2>Occupation</h2>

      <input
        placeholder="Profession"
        value={data.profession}
        onChange={e => updateField("profession", e.target.value)}
      />

      <input
        placeholder="Phone"
        value={data.phone}
        onChange={e => updateField("phone", e.target.value)}
      />
    </>
  );
}
