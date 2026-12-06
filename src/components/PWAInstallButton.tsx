import { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="min-h-[34px] px-2.5 py-1 rounded-xl border-2 border-pink-200 bg-[#FFF8FA] text-xs font-extrabold text-pink-600 flex items-center gap-1 hover:bg-pink-50 transition-colors whitespace-nowrap shrink-0"
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span>ホームに追加</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="min-h-[34px] px-2.5 py-1 rounded-xl border-2 border-pink-200 bg-[#FFF8FA] text-xs font-extrabold text-pink-600 flex items-center gap-1 hover:bg-pink-50 transition-colors whitespace-nowrap shrink-0"
        >
          <Share className="w-3.5 h-3.5 shrink-0" />
          <span>ホームに追加</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div className="w-full max-w-sm rounded-3xl border-2 border-pink-200 bg-white p-5 shadow-xl text-[#4A2535]">
              <div className="flex items-center justify-between gap-2">
                <h2
                  id="ios-install-title"
                  className="text-base font-extrabold"
                >
                  iPhone / iPad のホームに追加
                </h2>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="w-8 h-8 rounded-full bg-pink-50 text-pink-600 flex items-center justify-center hover:bg-pink-100"
                  aria-label="とじる"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-3 flex items-center gap-3 rounded-2xl bg-[#FFF5F8] p-3 border border-pink-100">
                <img
                  src="./apple-touch-icon.png"
                  alt="あなうめ算数アプリのアイコン"
                  className="w-14 h-14 rounded-2xl border border-pink-200 shrink-0"
                />
                <div className="text-xs leading-relaxed text-[#5C3647]">
                  モグラのアイコンでホーム画面からすぐ開けるようになります。
                </div>
              </div>

              <ol className="mt-3 space-y-2 text-sm font-medium text-[#5C3647]">
                <li>
                  1. Safari の <strong>共有ボタン（□↑）</strong> をタップ
                </li>
                <li>
                  2. 下にスクロールして <strong>「ホーム画面に追加」</strong> をタップ
                </li>
                <li>
                  3. 右上の <strong>「追加」</strong> をタップ
                </li>
              </ol>

              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-4 w-full min-h-[44px] rounded-2xl border-b-4 border-pink-700 bg-pink-500 text-sm font-extrabold text-white hover:bg-pink-600"
              >
                わかった！
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
