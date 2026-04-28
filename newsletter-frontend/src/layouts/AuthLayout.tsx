import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen w-full selection:bg-primary-fixed selection:text-on-primary-fixed m-0">
      {/* Left Side: Branding */}
      <div
        className="hidden lg:flex lg:w-1/2 p-12 flex-col justify-center text-white relative overflow-hidden bg-[linear-gradient(135deg,#4f46e5_0%,#be185d_100%)]"
      >
        <div className="max-w-md mx-auto relative z-10 flex flex-col gap-8">
          <div className="flex items-center gap-2 font-headline font-bold tracking-wider text-sm">
            <span className="material-symbols-outlined text-white [font-variation-settings:'FILL'_1]">
              description
            </span>
            EDITORIAL ARCHITECT
          </div>
          <h1 className="font-headline text-5xl font-bold tracking-tight leading-tight">
            Manage your newsletters with ease.
          </h1>
          <p className="font-body text-lg text-white/90 leading-relaxed font-medium">
            The precision of a data-driven marketing tool combined with the
            authoritative weight of a premium newsroom.
          </p>
          <div className="flex items-center gap-4 mt-8">
            <div className="flex -space-x-3">
              <img
                alt="User avatar"
                className="w-10 h-10 rounded-full border-2 border-primary-container object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsw2mdRzUbr2h26KKznzk8ZdR-WLHDe8gBsu8k7mR5lf1zK1Z0o8djiGN-3XBk0TJZiH5_8k-4S_AVh4dmyfuqDpqLPw54cUKwkeFCh6VPxWzVdSumkcr6oNp6UDh2f4R5Rx6VAKP8hNXesoqV2gsaztwz37MHsytpzpRpoCjeqp0LmPnO89pDJ-GCB_PSTfrivGZHcwLUAZlr24T_OOyi5iTdFV1nmPCJ0wIRAsUsraxDGq06hhf-m3TziVED9c-aAjT1hSSAtEc"
              />
              <img
                alt="User avatar"
                className="w-10 h-10 rounded-full border-2 border-primary-container object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZBlVBf_RvGJ6xDfC27tHiDCLsw6rBlFh3L90wY-O-qmM-D7E-Br2F3yAb63fTusfZJewLN7so2fcRRU6Q8D3JiA0-vz0lzZ0XrTid44lQ2eVpXkLP2zyUiAN1218vYxr1uqxk6oAGY3_z4Xo8GgZ8k8hqay3Stg1BSpKxjRoMh2QUKKG8lpBnVdOIC01315hOUExL9w-6SIhJYPalE1zUTUAhQZP2M1XHrWv9UvfFr9Xzu66MTqp059IsPsMao8VEU53bUtiJG4k"
              />
              <img
                alt="User avatar"
                className="w-10 h-10 rounded-full border-2 border-primary-container object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAq32tAVYdGbXeI_k6-Aj-8vaEAdSis60P7R3Z3odLPv_YdXMEiIEACPeVUxZu0801EsHEoxoSFLi9Qbqf9ySwyxUwgRT-w2yrD8Q4FysKK7vMkP58yC7WCR61sUH9xywe4Kbi8HGxFAMBzS31JpgA6rqnHFAwJT_Q3jBkINvkg17vLrf_aFO05dXl45hI1xvCdcWrZKSmARtt3_iZG5Fshkbvhu0MKEEh6hZ1ufzFlkQtdobaEm8Ao_FnXRzhrVCcZmYJYA9JQfJM"
              />
            </div>
            <div>
              <div className="font-headline font-bold text-sm">
                Join 10,000+
              </div>
              <div className="font-body text-xs text-white/80">
                Editors worldwide
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side: Container */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 bg-surface-container-lowest">
        <main className="w-full max-w-[440px]">{children}</main>
      </div>
    </div>
  );
}
