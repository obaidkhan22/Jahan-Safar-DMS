import { Check, Palette } from "lucide-react";
import { useTheme, type Theme } from "../../contexts/ThemeContext";

const themes: {
  value: Theme;
  label: string;
  color: string;
}[] = [
  {
    value: "neutral",
    label: "Neutral",
    color: "#737373",
  },
  {
    value: "lime",
    label: "Lime",
    color: "#84cc16",
  },
  {
    value: "violet",
    label: "Violet",
    color: "#8b5cf6",
  },
];

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex items-center gap-2">
      <Palette className="size-4 text-muted-foreground" />

      <select
        value={theme}
        onChange={(event) => setTheme(event.target.value as Theme)}
        aria-label="Select application theme"
        className="h-9 rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
      >
        {themes.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>

      <div
        className="size-3 rounded-full"
        style={{
          backgroundColor: themes.find((item) => item.value === theme)?.color,
        }}
      />
    </div>
  );
}
