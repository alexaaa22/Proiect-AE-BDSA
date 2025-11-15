import { useEffect, useState } from "react";
import api from "../api";

function CartPage() {
    const [items, setItems] = useState([]);

    const loadCart = async () => {
        const res = await api.get("/cart");
        setItems(res.data);
    };

    useEffect(() => {
        loadCart();
    }, []);

    const updateQuantity = async (id, quantity) => {
        if (quantity < 1) return;
        await api.put(`/cart/${id}`, { quantity });
        loadCart();
    };

    const removeItem = async (id) => {
        await api.delete(`/cart/${id}`);
        loadCart();
    };

    const total = items.reduce((sum, item) => {
        const price = item.productId?.price || 0;
        return sum + price * item.quantity;
    }, 0);

    const finalizeOrder = async () => {
        try {
            await api.post("/orders");
            alert("Comanda a fost plasată cu succes!");
            loadCart(); // reîncărcăm coșul după golire
        } catch (err) {
            alert("Eroare la trimiterea comenzii.");
        }
    };


    return (
        <div className="page-wrapper">
            <div className="page-header">
                <div className="page-title-block">
                    <h1>Coșul meu de parfumuri</h1>
                    <p>Vezi parfumurile selectate și ajustează cantitățile.</p>
                </div>
                <div className="chip-soft">
                    {items.length === 0
                        ? "Coș gol"
                        : `${items.length} linii de coș înregistrate în MongoDB`}
                </div>
            </div>

            <section className="cart-card">
                {items.length === 0 ? (
                    <p style={{ fontSize: 13, color: "rgba(255,255,255,0.8)" }}>
                        Coșul este gol. Adaugă parfumuri din pagina de catalog.
                    </p>
                ) : (
                    <>
                        <div className="cart-list">
                            {items.map((item) => (
                                <div key={item._id} className="cart-item">
                                    <div>
                                        <div className="cart-title">
                                            {item.productId?.title || "Produs necunoscut"}
                                        </div>
                                        <div className="cart-subtitle">
                                            {item.productId?.price} lei / buc.
                                        </div>
                                    </div>

                                    <input
                                        type="number"
                                        min="1"
                                        className="cart-qty-input"
                                        value={item.quantity}
                                        onChange={(e) =>
                                            updateQuantity(item._id, parseInt(e.target.value, 10))
                                        }
                                    />

                                    <div className="cart-price">
                                        {item.productId
                                            ? item.productId.price * item.quantity
                                            : 0}{" "}
                                        lei
                                    </div>

                                    <button
                                        type="button"
                                        className="btn-remove"
                                        onClick={() => removeItem(item._id)}
                                    >
                                        Șterge
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="cart-footer">
                            <div>
                                <div className="cart-total-label">Total coș (simulat)</div>
                                <div className="cart-total-value">{total} lei</div>
                            </div>
                            <button className="btn-cta" onClick={finalizeOrder}>
                                Finalizează comanda
                            </button>

                        </div>
                    </>
                )}
            </section>
        </div>
    );
}

export default CartPage;
