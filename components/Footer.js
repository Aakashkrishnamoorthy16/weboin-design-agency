export default function Footer() {
  return (
    <footer className="border-t border-slate-200 py-10 dark:border-slate-800">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-sm text-slate-500 sm:flex-row">
        <p className="font-bold text-slate-800 dark:text-slate-100">
          Pixel<span className="text-brand-600">Craft</span> Studio
        </p>
        <p>Anna Salai, Chennai · hello@pixelcraft.studio</p>
        <p>© {new Date().getFullYear()} PixelCraft Studio. All rights reserved.</p>
      </div>
    </footer>
  );
}
