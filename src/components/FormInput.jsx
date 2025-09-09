
import "./form.css";
export default function FormInput({
  label,
  type,
  placeholder,
  name,
  register,
  rules,
  error,
}) {
  return (
    <div className="form-group">
      <label className="form-label">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        {...register(name, rules)}
        className={`form-input ${error ? "error" : ""}`}
      />
      {error && <p className="error-message">{error.message}</p>}
    </div>
  );
}
