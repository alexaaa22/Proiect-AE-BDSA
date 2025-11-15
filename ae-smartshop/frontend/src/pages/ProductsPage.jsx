import { useEffect, useState } from "react";
import api from "../api";
import ProductCard from "../components/ProductCard";

function ProductsPage() {
    const [products, setProducts] = useState([]);
    const [externalProducts, setExternalProducts] = useState([]);
    const [message, setMessage] = useState("");

    const loadProducts = async () => {
        const res = await api.get("/products");
        setProducts(res.data);
    };


    const loadExternal = async () => {
        try {
            const res = await api.get("/external/fragrances");
            setExternalProducts(res.data.slice(0, 10));
        } catch {
            setExternalProducts([]);
        }
    };

    useEffect(() => {
        loadProducts();
        loadExternal();
    }, []);

    const handleAddToCart = async (product) => {
        try {
            await api.post("/cart", {
                productId: product._id || product.id,
                quantity: 1,
            });
            setMessage(`„${product.title}” a fost adăugat în coș.`);
            setTimeout(() => setMessage(""), 2000);
        } catch {
            setMessage("Eroare la adăugarea în coș.");
            setTimeout(() => setMessage(""), 2000);
        }
    };

    return (
        <div className="page-wrapper">
            <div className="page-header">
                <div className="page-title-block">
                    <h1>Catalog parfumerie</h1>
                    <p>
                        Explorează selecția noastră de parfumuri iconice. Apasă „Coș” pentru a
                        simula o comandă.
                    </p>
                </div>
                <div className="chip-soft">
                    {products.length} parfumuri din baza de date + feed extern
                </div>
            </div>

            {message && (
                <div className={`badge-msg ${message.includes("Eroare") ? "badge-error" : "badge-success"}`}>
                    {message}
                </div>
            )}

            <div className="product-layout">
                <section className="section-card">
                    <div className="section-header">
                        <h2>Parfumuri din parfumeria ta</h2>
                        <span>Stocate în MongoDB (colecția „products”).</span>
                    </div>
                    <div className="product-grid">
                        {products.map((p) => (
                            <ProductCard
                                key={p._id}
                                product={p}
                                onAddToCart={handleAddToCart}
                            />
                        ))}
                        {products.length === 0 && (
                            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.75)" }}>
                                Nu ai încă parfumuri în colecție. Poți insera documente în
                                MongoDB (smartshop.products).
                            </p>
                        )}
                    </div>
                </section>

                <section className="section-card">
                    <div className="section-header">
                        <h2>Recomandări dintr-un serviciu extern</h2>
                        <span>Produse preluate prin API extern.</span>
                    </div>
                    <div className="external-list">
                        {externalProducts.map((p) => (
                            <div key={p.externalId} className="external-item">
                                <div className="external-avatar">
                                    {(p.title || "P")[0]}
                                </div>
                                <div className="external-text">
                                    <strong>{p.title}</strong>
                                    <span>{p.price} $ · {p.source}</span>
                                </div>
                            </div>
                        ))}
                        {externalProducts.length === 0 && (
                            <p style={{ fontSize: 12, color: "var(--text-muted)" }}>
                                Nu s-au putut încărca produsele externe. Secțiune demonstrativă de integrare API.
                            </p>
                        )}
                    </div>
                </section>

            </div>
        </div>
    );
}

export default ProductsPage;
