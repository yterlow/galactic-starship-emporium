interface HeaderProps {
  title: string;
  totalUnits: number;
}

function Header({ title, totalUnits }: HeaderProps) {
  return (
    <header className="header">
      <h1>{title}</h1>
      <p className="header-basket" aria-live="polite">
        Basket: <strong>{totalUnits}</strong>{" "}
        {totalUnits === 1 ? "unit" : "units"}
      </p>
    </header>
  );
}

export default Header;
