import { useEffect, useState } from "react";
import type { AppInfo } from "../electron.d";

function AboutPanel() {
  const api = window.electronAPI;
  const [info, setInfo] = useState<AppInfo | null>(null);

  useEffect(() => {
    if (!api) {
      return;
    }
    let isCancelled = false;
    api
      .getAppInfo()
      .then((result) => {
        if (!isCancelled) {
          setInfo(result);
        }
      })
      .catch(() => {
        // The panel simply hides the app version.
      });
    return () => {
      isCancelled = true;
    };
  }, [api]);

  return (
    <footer className="about">
      <p>
        {api
          ? `${info ? `${info.name} v${info.version} · ` : ""}Chrome ${api.versions.chrome} · Node ${api.versions.node} · Electron ${api.versions.electron}`
          : "Running in a regular browser (no Electron)."}
      </p>
    </footer>
  );
}

export default AboutPanel;
