# مستند تغییرات API، Seed و TanStack Query

این سند تمام فایل‌ها و تغییراتی را که برای پیاده‌سازی لایه API، دیتابیس JSON، اسکریپت Seed و کشینگ/مدیریت داده با **TanStack Query v5** در پروژه مستر اُ انجام شده توضیح می‌دهد.

---

## ۱. معماری کلی جریان داده

```mermaid
flowchart LR
  UI["کامپوننت‌ها (Dashboard, Cart, Checkout, Search, Contact, Reviews)"]
  TQ["TanStack Query Hooks (src/hooks/queries/*)"]
  API["کلاینت مرکزی API (src/lib/api.ts)"]
  ROUTES["Next.js Route Handlers (src/app/api/*/route.ts)"]
  DB["مخزن فایل JSON (src/lib/server/db.ts)"]
  JSON["data/data.json"]
  SEED["اسکریپت Seed (scripts/seed.mjs)"]

  UI --> TQ --> API --> ROUTES --> DB --> JSON
  SEED --> JSON
```

---

## ۲. دیتابیس JSON و اسکریپت Seed

برای شبیه‌سازی کامل بک‌اند و ذخیره واقعی تغییرات (سبد خرید، آدرس‌ها، سفارش‌ها، پروفایل، علاقه‌مندی‌ها، نظرات و پیام‌های تماس)، یک دیتابیس فایل‌محور ایجاد شده است:

- **`data/data.json`**: فایل دیتای پروژه شامل `categories`، `brands`، `products`، `productReviews`، `testimonials`، `articles`، `shippingMethods`، `profile`، `addresses`، `selectedAddressId`، `cart`، `wishlistIds`، `stockAlertIds`، `orders` و `contactMessages`.
- **`src/lib/server/seed-data.ts`**: تابع `buildSeedDatabase()` که اسنپ‌شات اولیه استاندارد را از فایل‌های `src/data/*` می‌سازد.
- **`src/lib/server/db.ts`**: توابع `readDb()`، `updateDb()` (با صف نوشتن ترتیبی برای جلوگیری از تداخل درخواست‌های هم‌زمان) و `hydrateCartItems()`. اگر فایل `data/data.json` وجود نداشته باشد، به‌صورت خودکار ساخته می‌شود.
- **`scripts/seed.mjs`** و اسکریپت **`pnpm seed`** در `package.json`:
  - برای ساخت یا ریست کردن `data/data.json` به حالت اولیه کافی است اجرا کنید:
    ```bash
    pnpm seed
    ```

---

## ۳. مسیرهای سرور Next.js Route Handlers (`src/app/api/`)

تمام Route Handlerها بر اساس استاندارد Next.js App Router ساخته شده‌اند و مستقیم به `data/data.json` متصل‌اند:

| مسیر API | متدها | توضیح |
| --- | --- | --- |
| `/api/products` | `GET` | لیست محصولات با پشتیبانی از فیلترهای `category`، `brand`، `q`، `sort`، `minPrice`، `maxPrice`، `inStock`، `discount` و `limit` |
| `/api/products/[slug]` | `GET` | جزئیات یک محصول، نظرات آن و ۴ محصول مشابه |
| `/api/cart` | `GET`, `POST`, `PATCH`, `DELETE` | دریافت سبد خرید، افزودن کالا، تغییر تعداد (`quantity` یا `delta`)، حذف یک کالا یا پاک‌کردن کل سبد |
| `/api/addresses` | `GET`, `POST`, `PATCH`, `DELETE` | لیست آدرس‌ها + آدرس فعال، افزودن آدرس جدید، ویرایش یا تغییر آدرس انتخاب‌شده و حذف آدرس |
| `/api/orders` | `GET`, `POST` | دریافت لیست سفارش‌ها و ثبت سفارش جدید (همراه با Snapshot اقلام و خالی کردن سبد خرید) |
| `/api/profile` | `GET`, `PATCH` | دریافت و ویرایش اطلاعات پروفایل کاربر (نام، شماره موبایل، ایمیل) |
| `/api/wishlist` | `GET`, `POST` | دریافت و افزودن/حذف (toggle) کالا در علاقه‌مندی‌ها |
| `/api/stock-alerts` | `GET`, `POST` | دریافت و فعال/غیرفعال‌سازی اطلاع‌رسانی موجودی کالا |
| `/api/reviews` | `GET`, `POST` | دریافت نظرات مشتریان و ثبت نظر جدید در صفحه اصلی |
| `/api/contact` | `GET`, `POST` | دریافت و ثبت پیام‌های فرم تماس با ما |
| `/api/discount/validate` | `POST` | بررسی اعتبار کد تخفیف (مثلاً `MRO10`) و محاسبه مبلغ تخفیف |

---

## ۴. لایه مرکزی API و TanStack Query v5

- **`src/lib/api.ts`**:
  - تابع مرکزی `apiRequest<T>()` با مدیریت خطای استاندارد (`ApiError`)، پشتیبانی از `AbortSignal` و خواندن `NEXT_PUBLIC_API_BASE_URL`.
  - آبجکت‌های دامنه‌محور: `productsApi`، `cartApi`، `addressesApi`، `ordersApi`، `profileApi`، `wishlistApi`، `stockAlertsApi`، `reviewsApi`، `contactApi` و `discountApi`.
- **`src/lib/query-keys.ts`**:
  - کارخانه کلیدهای متمرکز (`queryKeys`) برای کشینگ و `invalidateQueries` بدون خطای تایپی.
- **`src/components/providers/QueryProvider.tsx`**:
  - ساخت امن `QueryClient` با `useState` (سازگار با Next.js App Router) با تنظیمات پیش‌فرض:
    - `staleTime`: ۶۰ ثانیه
    - `gcTime`: ۵ دقیقه
    - `retry`: ۱ بار
    - `refetchOnWindowFocus`: `false`
- **`src/app/layout.tsx`**:
  - اضافه شدن `<QueryProvider>` در بالاترین سطح دور `<StoreProvider>`.
- **`src/hooks/queries/useStoreQueries.ts`**:
  - هوک‌های دریافت و ارسال داده کاربر (`useCartQuery`، `useAddressesQuery`، `useOrdersQuery`، `useProfileQuery`، `useWishlistQuery`، `useStockAlertsQuery` و mutationهای مربوطه همراه با Optimistic Update و همگام‌سازی کش).
- **`src/hooks/queries/useCatalogQueries.ts`**:
  - هوک‌های `useProductsQuery`، `useLiveSearchQuery` (با `keepPreviousData` و `AbortSignal`)، `useReviewsQuery`، `useSubmitReviewMutation`، `useSubmitContactMutation` و `useValidateDiscountMutation`.

---

## ۵. کامپوننت‌های به‌روزرسانی‌شده

- **`src/components/providers/StoreProvider.tsx`** و **`src/lib/cart-storage.ts`**:
  - **سبد خرید (Local-First در `localStorage`)**: اقلام سبد خرید فقط به‌صورت سبک (`{ productId, variantId, quantity }`) زیر کلید `mro_cart_v1` در `localStorage` ذخیره می‌شوند (با `useSyncExternalStore` بدون خطای Hydration و با همگام‌سازی بین تب‌ها). قیمت و موجودی لحظه‌ای محصولات آن از طریق `useProductsQuery` (TanStack Query) گرفته می‌شود و تنها هنگام نهایی‌کردن سفارش، کل اقلام به `POST /api/orders` ارسال شده و پس از موفقیت از `localStorage` پاک می‌شوند.
  - سایر stateهای سرور (آدرس‌ها، سفارش‌ها، پروفایل، علاقه‌مندی‌ها و خبررسانی موجودی) از طریق TanStack Query + Optimistic Updates با `data/data.json` همگام هستند و `activeProductSheet` به‌عنوان UI State محلی باقی مانده است.
- **`src/components/features/checkout/CheckoutView.tsx`**:
  - اتصال بررسی کد تخفیف به `POST /api/discount/validate` و ثبت نهایی سفارش به `POST /api/orders` همراه با وضعیت لودینگ.
- **`src/components/features/contact/ContactForm.tsx`**:
  - اتصال فرم تماس با ما به `POST /api/contact` از طریق `useSubmitContactMutation`.
- **`src/components/features/home/HomeFeedbackSection.tsx` و `ReviewFormSection.tsx`**:
  - دریافت و ثبت نظرات مشتریان با `useReviewsQuery` و `useSubmitReviewMutation` (`GET/POST /api/reviews`).
- **`src/components/layout/LiveSearchBar.tsx`**:
  - اتصال جستجوی زنده به `useLiveSearchQuery` (`GET /api/products?q=...&limit=6`) با کشینگ و لغو خودکار درخواست‌های قبلی.

---

## ۶. نحوه اتصال به بک‌اند واقعی در آینده

زمانی که بک‌اند اصلی آماده شد:
1. متغیر محیطی `NEXT_PUBLIC_API_BASE_URL` را در `.env.local` روی آدرس سرور جدید قرار دهید (مثلاً `https://api.mr-o.ir`).
2. اگر مسیر یا ساختار پاسخ برخی endpointها متفاوت بود، فقط کافی است فایل **`src/lib/api.ts`** را ویرایش کنید؛ تمام هوک‌های TanStack Query و کامپوننت‌های UI بدون تغییر باقی می‌مانند.
