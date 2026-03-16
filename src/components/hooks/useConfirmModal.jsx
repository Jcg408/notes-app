import { useCallback, useRef, useState } from "react";
import { createPortal } from "react-dom";

const ConfirmModal = ({
  isOpen,
  title,
  message,
  confirmText,
  cancelText,
  danger,
  onConfirm,
  onCancel,
}) => {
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
        onClick={(e) => e.stopPropagation()}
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

const defaultOptions = {
  title: "Confirm action",
  message: "Are you sure? This action is irreversible!",
  confirmText: "Confirm",
  cancelText: "Cancel",
  danger: true,
};

export function useConfirmModal() {
  const [modalState, setModalState] = useState({
    isOpen: false,
    options: defaultOptions,
  });

  const resolverRef = useRef(null);

  const close = useCallback((result) => {
    if (resolverRef.current) {
      resolverRef.current(result);
      resolverRef.current = null;
    }
    setModalState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const confirm = useCallback((options = {}) => {
    return new Promise((resolve) => {
      resolverRef.current = resolve;
      setModalState({
        isOpen: true,
        options: { ...defaultOptions, ...options },
      });
    });
  }, []);

  const ConfirmationModal = (
    <ConfirmModal
      isOpen={modalState.isOpen}
      {...modalState.options}
      onConfirm={() => close(true)}
      onCancel={() => close(false)}
    />
  );

  return { confirm, ConfirmationModal };
}
