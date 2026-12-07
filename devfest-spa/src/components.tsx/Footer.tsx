import { useGlobal } from "../context/GlobalContext";

export default function Footer() {
  const { t } = useGlobal();
  return <footer className="site-footer"><div className="container">{t("footer")}</div></footer>;
}
