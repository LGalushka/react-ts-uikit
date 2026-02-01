type ThemeToggleProps = {
  isNight: boolean;
  onToggle: () => void;
}

const ThemeToggle = ({isNight, onToggle}: ThemeToggleProps) => {
  return (
    <button onClick={onToggle} style={{ padding: '10px', cursor: 'pointer'}}>
      Сейчас: {isNight ? "🌙 Ночь" : "☀️ День"}
    </button>
  )
}

export default ThemeToggle;