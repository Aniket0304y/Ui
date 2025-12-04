export default function FooterPremium(){
  return (
    <footer className="py-8 px-6 sm:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-400">
        <div>© {new Date().getFullYear()} AutobotWA</div>
        <div className="flex gap-4">
          <a>Privacy</a>
          <a>Terms</a>
          <a>Contact</a>
        </div>
      </div>
    </footer>
  )
}
