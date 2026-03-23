import { useCallback, useRef, useState } from "react";
import type { MouseEvent, ReactElement } from "react";
import { createPortal } from "react-dom";

type ConfirmOptions = {
  title: string;
  message: string;
  confirmText: string;
  cancelText: string;
  danger: boolean;
};

type ConfirmModalProps = ConfirmOptions & {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

type ModalState = {
  isOpen: boolean;
  options: ConfirmOptions;
};

type ConfirmResolver = (result: boolean) => void;

const defaultOptions: ConfirmOptions = {
  title: "Confirm action",
  message: "Are you sure? This action is irreversible!",
  confirmText: "Confirm",
  cancelText: "Cancel",
  danger: true,
};

const ConfirmModal = ({
  isOpen,
  title,
  message,
  confirmText,
  cancelText,
  danger,
  onConfirm,
  onCancel,
}: ConfirmModalProps): ReactElement | null => {
  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()}
      >
        <h2 id="confirm-title" className="text-xl font-semibold">
          {title}
        </h2>
        <p className="mt-2 text-gray-700">{message}</p>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            className="rounded border px-4 py-2 hover:bg-gray-100"
            onClick={onCancel}
          >
            {cancelText}
          </button>
          <button
            type="button"
            className={
              danger
                ? "rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
                : "rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            }
            onClick={onConfirm}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export function useConfirmModal(): {
  confirm: (options?: Partial<ConfirmOptions>) => Promise<boolean>;
  ConfirmationModal: ReactElement | null;
} {
  const [modalState, setModalState] = useState<ModalState>({
    isOpen: false,
    options: defaultOptions,
  });

  const resolverRef = useRef<ConfirmResolver | null>(null);

  const close = useCallback((result: boolean) => {
    if (resolverRef.current) {
      resolverRef.current(result);
      resolverRef.current = null;
    }

    setModalState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const confirm = useCallback((options: Partial<ConfirmOptions> = {}) => {
    return new Promise<boolean>((resolve) => {
      resolverRef.current = resolve;
      setModalState({
        isOpen: true,
        options: { ...defaultOptions, ...options },
      });
    });
  }, []);

  const ConfirmationModal: ReactElement | null = (
    <ConfirmModal
      isOpen={modalState.isOpen}
      {...modalState.options}
      onConfirm={() => close(true)}
      onCancel={() => close(false)}
    />
  );

  return { confirm, ConfirmationModal };
}