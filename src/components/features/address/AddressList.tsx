"use client";

import { Button, Chip } from "@heroui/react";
import { Pen2Icon, TrashBinTrashIcon } from "@solar-icons/react/linear";
import type { Address } from "@/types/user";

interface AddressListProps {
  addresses: Address[];
  selectedAddressId?: string;
  onSelect: (address: Address) => void;
  onEdit: (address: Address) => void;
  onDelete: (addressId: string) => void;
}

export function AddressList({
  addresses,
  selectedAddressId,
  onSelect,
  onEdit,
  onDelete,
}: AddressListProps) {
  if (addresses.length === 0) {
    return (
      <div className="rounded-lg bg-background p-6 text-center text-sm text-muted">
        هنوز آدرسی ثبت نشده است.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
      {addresses.map((address) => {
        const isSelected = address.id === selectedAddressId;
        return (
          <div
            key={address.id}
            role="button"
            tabIndex={0}
            aria-pressed={isSelected}
            onClick={() => onSelect(address)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(address);
              }
            }}
            className={`flex cursor-pointer flex-col justify-between gap-4 rounded-xl bg-background p-4 text-center transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              isSelected
                ? "scale-[1.008] ring-2 ring-primary"
                : "hover:bg-background/80"
            }`}
          >
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center">
                  <span className="text-sm font-extrabold text-foreground">
                    {address.title}
                  </span>
                  <Chip
                    size="sm"
                    color="default"
                    className="rounded-[8px] bg-default/30 py-0.5 text-xs font-bold text-foreground"
                  >
                    {address.city}
                  </Chip>
                </div>
              </div>
              <p className="text-xs text-right leading-relaxed text-muted">
                {address.fullAddress}
              </p>
            </div>

            <div
              className="grid w-full grid-cols-2 gap-2"
              onClick={(e) => e.stopPropagation()}
              onKeyDown={(e) => e.stopPropagation()}
            >
              <Button
                size="sm"
                variant="tertiary"
                onPress={() => onEdit(address)}
                className="w-full rounded-lg px-3 text-xs font-bold text-foreground"
              >
                <Pen2Icon size={14} />
                ویرایش
              </Button>
              <Button
                size="sm"
                variant="danger"
                onPress={() => onDelete(address.id)}
                className="w-full rounded-lg px-3 text-xs font-bold"
              >
                <TrashBinTrashIcon size={14} />
                حذف
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
