export default function Header() {
  return (
    <header className="bg-[#3b82f6] text-white shadow-md border-b border-[#e63946]/20">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="inline-block bg-transparent">
          <img
            src="/motors-logo-transparent.png"
            alt="MOTORS Logo"
            className="h-16 w-auto inline-block"
          />
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <a
            href="https://motorssooq.com/en"
            target="_blank"
            className="hover:text-[#e63946] transition-colors font-medium"
          >
            الرئيسية
          </a>
          <a
            href="https://motorssooq.com/en/all-ads"
            target="_blank"
            className="hover:text-[#e63946] transition-colors font-medium"
          >
            السيارات
          </a>
          <a
            href="https://motorssooq.com/en/add-ad"
            target="_blank"
            className="hover:text-[#e63946] transition-colors font-medium"
          >
            بيع سيارتك
          </a>
          <a
            href="https://motorssooq.com/en/auctions"
            target="_blank"
            className="hover:text-[#e63946] transition-colors font-medium"
          >
            المزادات
          </a>
        </nav>
      </div>
    </header>
  );
}
