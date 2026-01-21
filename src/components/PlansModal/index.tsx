"use client";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { plans } from "@/utils/planFeatures";
import { Check } from "lucide-react";

type PlansModalProps = {
    isOpen: boolean;
    onClose: () => void;
};

export function PlansModal({ isOpen, onClose }: PlansModalProps) {
    const handleCheckout = async (priceId: string) => {
        const response = await fetch("api/checkout", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ priceId }),
        });

        const data = await response.json();

        if (data.url) {
            window.location.href = data.url;
        } else {
            alert("Erro ao redirecionar para o checkout.");
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="max-w-4xl bg-gray-900 border-gray-700 text-white">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-center">
                        Escolha seu Plano
                    </DialogTitle>
                    <DialogDescription className="text-center text-gray-400">
                        Sua conta está inativa. Escolha um plano para continuar usando nossos serviços.
                    </DialogDescription>
                </DialogHeader>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                    {plans.map((plan) => (
                        <div
                            key={plan.id}
                            className={`relative flex flex-col p-5 rounded-2xl border ${plan.popular
                                    ? "border-purple-500 bg-gray-800"
                                    : "border-gray-700 bg-gray-800/50"
                                }`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-500 to-pink-500 text-xs font-semibold px-3 py-1 rounded-full">
                                    Popular
                                </div>
                            )}

                            <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                            <div className="flex items-baseline gap-1 mb-2">
                                <span className="text-3xl font-bold">{plan.price}</span>
                                <span className="text-gray-400 text-sm">/month</span>
                            </div>
                            <p className="text-gray-400 text-sm mb-4">{plan.description}</p>

                            <div className="flex flex-col gap-2 flex-1 mb-4">
                                {plan.features.map((feature, index) => (
                                    <span
                                        key={index}
                                        className="flex items-center text-sm text-gray-300 gap-2"
                                    >
                                        <Check size={16} className="text-green-500 flex-shrink-0" />
                                        {feature}
                                    </span>
                                ))}
                            </div>

                            <button
                                onClick={() => handleCheckout(plan.priceId)}
                                className={`w-full rounded-full py-2.5 font-medium transition-colors ${plan.popular
                                        ? "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                                        : "bg-gray-600 hover:bg-gray-500"
                                    }`}
                            >
                                {plan.buttonText}
                            </button>
                        </div>
                    ))}
                </div>
            </DialogContent>
        </Dialog>
    );
}
