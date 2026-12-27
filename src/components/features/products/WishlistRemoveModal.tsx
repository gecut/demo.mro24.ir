"use client";

import Image from "next/image";
import { Button } from "@heroui/react";
import { HeartIcon, TrashBinTrashIcon } from "@solar-icons/react/linear";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { getPrimaryMedia } from "@/lib/product";
import type { Product } from "@/types/product";

interface WishlistRemoveModalProps {
  isOpen: boolean;
  product: Product | null;
  onCancel: () => void;
  onConfirm: () => void;
}

export function WishlistRemoveModal({
  isOpen,
  product,
  onCancel,
  onConfirm,
}: WishlistRemoveModalProps) {
  const media = product ? getPrimaryMedia(product) : null;

  return (
    <BottomSheet
      isOpen={isOpen}
      onOpenChange={(open) => {
        if (!open) onCancel();
      }}
      title="حذف از علاقه‌مندی‌ها"
      icon={<HeartIcon size={17} />}
      size="sm"
      closeAriaLabel="بستن تایید حذف از علاقه‌مندی‌ها"
      footer={
        <div className="grid w-full grid-cols-2 gap-2">
          <Button
            variant="tertiary"
            onPress={onCancel}
            className="w-full rounded-lg bg-background px-4 text-xs font-bold text-foreground sm:text-sm"
          >
            انصراف
          </Button>
          <Button
            variant="danger"
            onPress={onConfirm}
            className="w-full rounded-lg bg-red-600 px-4 text-xs font-bold text-white hover:bg-red-700 sm:text-sm"
          >
            <TrashBinTrashIcon size={15} />
            حذف از علاقه‌مندی‌ها
          </Button>
        </div>
      }
    >
      <div className="space-y-3">
        {product && media ? (
          <div className="flex items-center gap-3 rounded-lg bg-default/60 p-3">
            <div className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-background">
              <Image
                src={media.url}
                alt={media.alt}
                fill
                sizes="56px"
                className="object-contain p-1.5"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="line-clamp-2 text-xs font-extrabold text-foreground sm:text-sm">
                {product.title}
              </p>
              <p className="mt-0.5 text-[11px] text-muted">
                {product.brand.name}
              </p>
            </div>
          </div>
        ) : null}

        <p className="text-xs leading-relaxed text-foreground sm:text-sm">
          آیا مطمئن هستید که می‌خواهید محصول{" "}
          <span className="font-black text-primary">
            «{product?.title ?? "انتخاب‌شده"}»
          </span>{" "}
          را از فهرست علاقه‌مندی‌ها حذف کنید؟
        </p>
      </div>
    </BottomSheet>
  );
}
