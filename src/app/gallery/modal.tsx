import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Photo } from "@/types/gallery.type";
import { X } from "lucide-react";
import React from "react";

interface ModalProps {
    activePhoto: Photo | null;
    onClose: () => void;
}

export const Modal: React.FC<ModalProps> = ({ activePhoto, onClose }) => (
    <AnimatePresence>
        {activePhoto && (
            <Dialog open={!!activePhoto} onClose={onClose} className="relative z-50">
                <motion.div
                    key="modal-backdrop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="fixed inset-0 bg-black/80"
                    aria-hidden="true"
                />
                <div className="fixed inset-0 flex items-center justify-center p-4">
                    <DialogPanel
                        as={motion.div}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="relative max-w-6xl max-h-[90vh] w-full h-[90vh] overflow-hidden rounded-lg shadow-lg"
                    >
                        <DialogTitle className="sr-only">{activePhoto.title}</DialogTitle>
                        <Image
                            src={activePhoto.src}
                            alt={activePhoto.title}
                            fill
                            className="object-contain"
                        />
                        <button
                            className="absolute top-4 right-4 text-white hover:text-primary-pink transition-colors duration-200 p-2 rounded-full bg-black/40"
                            onClick={onClose}
                            aria-label="Close photo viewer"
                        >
                            <X className="h-6 w-6" />
                        </button>
                    </DialogPanel>
                </div>
            </Dialog>
        )}
    </AnimatePresence>
);
