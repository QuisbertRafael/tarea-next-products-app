import "./page.css";

interface Product {
  id: number;
  image: string;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
}

export default async function Productos() {
  const res = await fetch("https://dummyjson.com/products?limit=8");
  const data = await res.json();
  const products: Product[] = data.products;

return (
    <div className="productos-grid">
      {products.map((product) => (
        <div key={product.id} className="card">
          <img src={product.thumbnail} alt={product.title} />
          <div className="card-body">
            <h3 className="card-title">{product.title}</h3>
            <p className="card-description">{product.description}</p>
            <p className="card-price">${product.price}</p>
          </div>
        </div>
      ))}
    </div>
  );
}