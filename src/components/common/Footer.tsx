import { Link } from 'react-router-dom';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-sm text-gray-500 sm:flex-row">
        <p>© {currentYear} Madri Noivas. Todos os direitos reservados.</p>
        <nav aria-label="Links legais" className="flex items-center gap-4">
          <Link to="/privacy-policy" className="hover:text-madriGold hover:underline transition-colors">
            Política de Privacidade
          </Link>
        </nav>
      </div>
    </footer>
  );
}
