import HeaderImg from '../assets/img/header.jpg'

const Header = () => {
  return (
    <header className="text-white text-center d-flex flex-column align-items-center bg-dark p-5" style={{
         backgroundImage:
          `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${HeaderImg})`,
        backgroundColor:   ` rgba(0,0,0,0.5)`,
        backgroundSize: `cover`,
        backgroundPosition: `center`,
    }} >
      <h1>¡Pizzería Mamma Mia!</h1>
      <h4>¡Tenemos las mejores pizzas que podrás encontrar!</h4>
      <hr />
    </header>
  )
}

export default Header