import '../app.css';

const Cart = ({ cart, setCart }) => {
    return (
        <div>
            <h1 Classname='apptitle'>your shopping cart</h1>
            <section classname='cartcontainer'>
                {cart.length == 0 && <p ClassName='emptying'>your cart is empty</p>}
                {cart.map((item) => (
                     <div key={item.image} alt={item.name} className='cartitemimage' />
                        <img src={item.image} alt={item.name} className='cartitemimage' />
                        <p Classname='cartitemname'>{item.name}</p>
                        <p Classname='cartitemprice'>price: ${item.price} / 1b /each</p>
                        <p Clssname=' cartotemquantity'>quantity: {item.quantity}</p>
                        <p Classname='cartitemtotal'>total: ${ (item.price * item.quantity).toFixed(2) }</p>
                        <button Classname='removebtn'>remove</button>
                    </div>  
                ))}

                 <p CLassName='cartotal'>
                    Total: ${cart.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2)}
                </p>
            </section>
        </div>
    );
};

export default Cart;