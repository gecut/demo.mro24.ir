"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ClockCircleIcon,
  LetterIcon,
  MapPointIcon,
  PhoneRoundedIcon,
  SmartphoneIcon,
} from "@solar-icons/react/linear";

const HIDDEN_FOOTER_PATHS = ["/cart", "/checkout"];

export function Footer() {
  const pathname = usePathname();
  const isHidden = HIDDEN_FOOTER_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );

  if (isHidden) return null;

  return (
    <footer className="mt-20 w-full bg-black text-white py-24 px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 text-center sm:grid-cols-2 sm:px-6 sm:text-right lg:grid-cols-4">
        <div className="flex flex-col items-center space-y-4 sm:items-start">
          <Link
            href="/"
            className="inline-flex flex-col items-center gap-3 transition-opacity hover:opacity-85 sm:flex-row"
          >
            <div className="flex items-center gap-3">
              <Image
                src="/images/pilot.PNG"
                alt="لوگوی پایلوت"
                width={64}
                height={64}
                className="size-14 shrink-0 rounded-xl object-contain sm:size-16"
              />
              <Image
                src="/images/mro-logo.png"
                alt="لوگوی مستر اُ"
                width={48}
                height={48}
                className="size-12 shrink-0 object-contain"
              />
            </div>
            <span className="inline-block rounded-xl bg-primary px-4 py-2 text-sm font-black text-primary-foreground">
              هایپرمارکت مستر اُ
            </span>
          </Link>
          <p className="text-xs font-bold leading-relaxed text-white">
            تمامی حقوق برای فروشگاه اینترنتی مستر اُ محفوظ است.
          </p>
        </div>

        <div className="flex flex-col items-center space-y-3 sm:items-start">
          <h3 className="text-sm font-extrabold text-white">دسترسی سریع</h3>
          <ul className="space-y-2.5 text-xs font-medium text-white/75">
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                صفحه خانه
              </Link>
            </li>
            <li>
              <Link
                href="/products"
                className="transition-colors hover:text-white"
              >
                محصولات فروشگاه
              </Link>
            </li>
            <li>
              <Link
                href="/articles"
                className="transition-colors hover:text-white"
              >
                مقالات و مجله
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="transition-colors hover:text-white"
              >
                تماس با ما
              </Link>
            </li>
          </ul>
        </div>

        <div className="flex flex-col items-center space-y-3 text-center sm:items-start sm:text-right">
          <h3 className="text-sm font-extrabold text-white">اطلاعات تماس</h3>
          <ul className="flex flex-col items-center space-y-2.5 text-xs text-white/75 sm:items-start">
            <li className="flex items-start justify-center gap-2 sm:justify-start">
              <PhoneRoundedIcon
                size={16}
                className="mt-0.5 hidden shrink-0 text-primary md:block"
              />
              <span>
                تلفن ثابت:{" "}
                <a
                  href="tel:38489999"
                  dir="ltr"
                  className="inline-block tabular-nums transition-colors hover:text-white"
                >
                  ۳۸۴۸۹۹۹۹
                </a>
              </span>
            </li>
            <li className="flex items-start justify-center gap-2 sm:justify-start">
              <SmartphoneIcon
                size={16}
                className="mt-0.5 hidden shrink-0 text-primary md:block"
              />
              <span>
                تلفن همراه:{" "}
                <a
                  href="tel:09152058999"
                  dir="ltr"
                  className="inline-block tabular-nums transition-colors hover:text-white"
                >
                  ۰۹۱۵۲۰۵۸۹۹۹
                </a>
              </span>
            </li>
            <li className="flex items-start justify-center gap-2 sm:justify-start">
              <ClockCircleIcon
                size={16}
                className="mt-0.5 hidden shrink-0 text-primary md:block"
              />
              <span>ساعات پاسخگویی: همه‌روزه ۸ تا ۲۲</span>
            </li>
            <li className="flex items-start justify-center gap-2 sm:justify-start">
              <LetterIcon
                size={16}
                className="mt-0.5 hidden shrink-0 text-primary md:block"
              />
              <span>
                ایمیل:{" "}
                <a
                  href="mailto:support@mr-o.ir"
                  className="transition-colors hover:text-white"
                >
                  support@mr-o.ir
                </a>
              </span>
            </li>
            <li className="flex items-start justify-center gap-2 sm:justify-start">
              <MapPointIcon
                size={16}
                className="mt-0.5 hidden shrink-0 text-primary md:block"
              />
              <span>نشانی: تهران، سعادت‌آباد، بلوار دریا، پلاک ۲۴</span>
            </li>
          </ul>
        </div>

        <div className="flex flex-col items-center space-y-3 text-center sm:items-start sm:text-right">
          <h3 className="text-sm font-extrabold text-white">درباره مستر اُ</h3>
          <p className="text-center text-xs leading-relaxed text-white/75">
            فروشگاه اینترنتی هایپرمارکتی تک‌فروشنده با عرضه مستقیم اقلام تازه،
            ارسال سریع در زنجیره سرد و پیگیری شفاف سفارش‌ها.
            <br />
            تأمین روزانه لبنیات، میوه دست‌چین و کالاهای اساسی با تضمین کیفیت،
            بسته‌بندی استاندارد و پشتیبانی پاسخ‌گو در تمام روزهای هفته.
          </p>
        </div>
      </div>
    </footer>
  );
}
