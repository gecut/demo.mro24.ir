import { Skeleton } from "@heroui/react";
import { ProductCardSkeleton } from "@/components/ui/skeletons/ProductCardSkeleton";

/**
 * Matches the home page layout: hero banner carousel, categories grid,
 * flash offers banner, and store product shelf.
 */
export function HomeSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="در حال بارگذاری صفحه اصلی"
      className="space-y-8 pb-6 md:space-y-12 lg:space-y-16"
    >
      {/* بنر اصلی (هیروسکشن) */}
      <section className="mx-auto max-w-7xl px-4 pt-4 sm:px-6">
        <div className="relative aspect-[21/10] w-full overflow-hidden rounded-2xl sm:rounded-3xl">
          <Skeleton className="h-full w-full rounded-none" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-2.5 flex items-center justify-center gap-1.5 sm:bottom-4"
          >
            <span className="h-1.5 w-5 rounded-full bg-background/70 sm:h-2 sm:w-7" />
            <span className="h-1.5 w-1.5 rounded-full bg-background/40 sm:h-2 sm:w-2" />
            <span className="h-1.5 w-1.5 rounded-full bg-background/40 sm:h-2 sm:w-2" />
          </div>
        </div>
      </section>

      {/* دسته‌بندی‌ها */}
      <section className="mx-auto max-w-7xl space-y-4 px-4 sm:px-6">
        <Skeleton className="mx-auto h-6 w-36 rounded-lg sm:mx-0 sm:h-7" />
        <div className="grid grid-cols-4 gap-x-1.5 gap-y-3 sm:gap-3 md:gap-4 lg:grid-cols-8 lg:gap-3">
          {Array.from({ length: 8 }).map((_, index) => (
            <Skeleton
              key={index}
              className="aspect-square w-full rounded-xl sm:rounded-2xl"
            />
          ))}
        </div>
      </section>

      {/* آفر موقت و تخفیف‌ها */}
      <section className="w-full space-y-4">
        <div className="mx-auto max-w-7xl space-y-2 px-4 sm:px-6">
          <Skeleton className="mx-auto h-6 w-32 rounded-lg sm:mx-0" />
          <Skeleton className="mx-auto h-7 w-60 rounded-lg sm:mx-0" />
        </div>
        <div className="w-full bg-default/60 py-6 md:py-10">
          <div className="mx-auto max-w-7xl space-y-4 px-4 sm:px-6 md:space-y-6">
            <div className="flex items-center justify-between gap-3">
              <Skeleton className="h-11 w-32 rounded-xl" />
              <Skeleton className="h-11 w-36 rounded-lg" />
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
              {Array.from({ length: 5 }).map((_, index) => (
                <ProductCardSkeleton
                  key={index}
                  surfaceClassName="bg-background"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* قفسه محصولات فروشگاه */}
      <section className="mx-auto max-w-7xl space-y-5 px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-2">
            <Skeleton className="h-6 w-48 rounded-lg sm:h-7" />
            <Skeleton className="h-4 w-64 rounded-lg" />
          </div>
          <Skeleton className="h-9 w-24 rounded-lg" />
        </div>

        <div className="flex gap-2 overflow-hidden">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton key={index} className="h-9 w-24 shrink-0 rounded-lg" />
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
          {Array.from({ length: 10 }).map((_, index) => (
            <ProductCardSkeleton key={index} />
          ))}
        </div>
      </section>
    </div>
  );
}
