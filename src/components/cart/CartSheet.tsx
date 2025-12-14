import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useCart } from "@/context/CartContext";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { toast } from "sonner";

export function CartSheet() {
    const { items, removeFromCart, updateQuantity, totalPrice, clearCart, isOpen, setIsOpen } = useCart();

    const handleCheckout = () => {
        toast.success("Order placed successfully! Enjoy your sweets!");
        clearCart();
        setIsOpen(false);
    };

    return (
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetContent className="flex w-full flex-col pr-0 sm:max-w-lg">
                <SheetHeader className="px-1">
                    <SheetTitle>Your Cart</SheetTitle>
                    <SheetDescription>
                        Review your sweets before checkout.
                    </SheetDescription>
                </SheetHeader>

                {items.length > 0 ? (
                    <>
                        <ScrollArea className="flex-1 -mr-4 pr-4">
                            <div className="flex flex-col gap-4 pt-4">
                                {items.map((item) => (
                                    <div key={item.id} className="flex gap-4">
                                        <div className="h-20 w-20 overflow-hidden rounded-lg bg-muted border">
                                            {item.image_url ? (
                                                <img
                                                    src={item.image_url}
                                                    alt={item.name}
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-full w-full items-center justify-center bg-secondary">
                                                    <span className="text-2xl">🍬</span>
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex flex-1 flex-col">
                                            <div className="flex justify-between">
                                                <span className="font-semibold line-clamp-1">{item.name}</span>
                                                <span className="font-semibold">
                                                    ₹{(item.price * item.quantityInCart).toFixed(2)}
                                                </span>
                                            </div>
                                            <span className="text-sm text-muted-foreground">
                                                ₹{item.price.toFixed(2)} each
                                            </span>
                                            <div className="mt-auto flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        className="h-8 w-8"
                                                        onClick={() => updateQuantity(item.id, item.quantityInCart - 1)}
                                                    >
                                                        <Minus className="h-3 w-3" />
                                                    </Button>
                                                    <span className="w-4 text-center text-sm">
                                                        {item.quantityInCart}
                                                    </span>
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        className="h-8 w-8"
                                                        onClick={() => updateQuantity(item.id, item.quantityInCart + 1)}
                                                    >
                                                        <Plus className="h-3 w-3" />
                                                    </Button>
                                                </div>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8 text-destructive hover:bg-destructive/10"
                                                    onClick={() => removeFromCart(item.id)}
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </ScrollArea>
                        <div className="space-y-4 pr-6 pt-6">
                            <div className="flex items-center justify-between text-lg font-bold">
                                <span>Total</span>
                                <span>₹{totalPrice.toFixed(2)}</span>
                            </div>
                            <Button className="w-full gap-2" size="lg" onClick={handleCheckout}>
                                <ShoppingBag className="h-4 w-4" />
                                Checkout
                            </Button>
                        </div>
                    </>
                ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                            <ShoppingBag className="h-10 w-10 text-muted-foreground" />
                        </div>
                        <div>
                            <p className="text-lg font-semibold">Your cart is empty</p>
                            <p className="text-sm text-muted-foreground">
                                Add some delicious sweets to get started!
                            </p>
                        </div>
                        <Button variant="outline" onClick={() => setIsOpen(false)}>
                            Continue Shopping
                        </Button>
                    </div>
                )}
            </SheetContent>
        </Sheet>
    );
}
