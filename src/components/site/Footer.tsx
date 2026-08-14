import { getTranslations } from "next-intl/server";

export async function Footer() {
  const t = await getTranslations("footer");

  return (
    <footer className="border-t border-line-soft px-6 py-12 md:px-12">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <span className="font-mono text-[11px] text-mute">
          © {new Date().getFullYear()} {t("rights")}
        </span>
        <span className="font-mono text-[11px] text-mute">{t("builtWith")}</span>
      </div>
    </footer>
  );
}
