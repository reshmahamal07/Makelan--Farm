// The search box. No state here: the parent owns the text, this shows it and reports typing.

type SearchProps = {
  text: string;
  onText: (text: string) => void;
};

export default function Search({ text, onText }: SearchProps) {
  return (
    <label className="search">
      Search the menu
      <input
        type="search"
        value={text}
        onChange={(e) => onText(e.target.value)}
      />
    </label>
  );
}
