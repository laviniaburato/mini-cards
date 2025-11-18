const { useState } = React;

const products = [
    {
        category: 'Notebook',
        name: 'Lenovo Pro',
        desc: 'O melhor notebook do mercado atualmente.',
        price: 1500.00,
    },
    {
        category: 'Smartphone',
        name: 'Galaxy S25 Ultra',
        desc: 'A câmera mais avançada em um smartphone.',
        price: 4999.90,
    },
    {
        category: 'Monitor',
        name: 'Dell UltraSharp 27"',
        desc: 'Cores vibrantes e precisão para profissionais.',
        price: 2800.00,
    },
    {
        category: 'Acessório',
        name: 'Mouse Gamer Pro',
        desc: 'Precisão de 16.000 DPI e design ergonômico.',
        price: 349.99,
    }
];

function App() {
    return <div className="product-list">
        {products.map(product => (
            <Card
                category={product.category}
                name={product.name}
                desc={product.desc}
                price={product.price}
            />
        ))}
    </div>
}

function Card({ category, name, desc, price }) {
    const [description, setDescription] = useState('');
    function toggleDesc() {
        if (description === '') {
            setDescription(desc);
        } else {
            setDescription('');
        }
    }
    return <div className="card" onClick={toggleDesc}>
        <div className="profile">
            {category}
        </div>
        <div className="desc">
            <p>{name}</p>
            <p>{price}</p>
            <p>{description}</p>
        </div>
    </div>
}

ReactDOM.render(<App />, document.getElementById('root'));