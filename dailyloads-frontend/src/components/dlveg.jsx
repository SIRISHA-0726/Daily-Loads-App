import React, { useState } from "react";
const foodData = [
	{
		category: "STARTERS",
		items: [
			{
				img: "veg1s.jpg",
				name: "Cheese Corn Balls",
				desc: "Made with a mixture of cheese and corn, deep-fried to perfection.",
				price: 150,
				ingredients: "Cheese, Corn, Spices, Flour, Oil",
			},
			{
				img: "veg2s.jpg",
				name: "Veg Spring Rolls",
				desc: "It's light stir-fried and a perfect combination of veggies with mild Indian spices.",
				price: 120,
				ingredients: "Cabbage, Carrot, Capsicum, Flour, Spices",
			},
			{
				img: "veg4s.jpg",
				name: "Butter Garlic Mushrooms",
				desc: "Its semi steamed and showered with garlic sauce and butter with spices.",
				price: 180,
				ingredients: "Mushrooms, Butter, Garlic, Spices",
			},
			{
				img: "veg3s.jpg",
				name: "Vegetable Lasagna",
				desc: "This meatless lasagna recipe is packed with bell pepper, zucchini, and carrots, sautéed until golden on the edges.",
				price: 220,
				ingredients: "Bell Pepper, Zucchini, Carrots, Cheese, Pasta",
			},
			{
				img: "veg5s.jpg",
				name: "Toma-Cado Bruschetta",
				desc: "A slice of bread toasted in the oven or grilled, often rubbed with garlic and topped with extra-virgin olive oil, tomato, and avocado.",
				price: 200,
				ingredients: "Bread, Tomato, Avocado, Olive Oil, Garlic",
			},
			{
				img: "veg6s.jpg",
				name: "Paneer Satay",
				desc: "Paneer marinated with flavorful spices, grilled served with peanut satay sauce.",
				price: 250,
				ingredients: "Paneer, Spices, Peanut Sauce",
			},
		],
	},
	{
		category: "Main Course",
		items: [
			{
				img: "veg1m.jpg",
				name: "Peas Pulao",
				desc: "It's a delicious one-pot rice pilaf made with green peas, spices, herbs & basmati rice. Serve matar pulao with raita & some papads.",
				price: 210,
				ingredients: "Rice, Peas, Spices, Herbs",
			},
			{
				img: "veg2m.jpg",
				name: "Thai Pineapple Fried Rice",
				desc: "Thai-style sweet and spicy pineapple fried rice with red bell pepper, cashews, and cilantro.",
				price: 230,
				ingredients: "Rice, Pineapple, Bell Pepper, Cashews, Cilantro",
			},
			{
				img: "veg3m.jpg",
				name: "Pink Sauce Pasta",
				desc: "The perfect blend of tomato and cream sauce, this pasta with pink sauce.",
				price: 240,
				ingredients: "Pasta, Tomato, Cream, Spices",
			},
			{
				img: "vegm4.jpg",
				name: "Kadai Paneer with Butter Naan",
				desc: "Paneer dish made by cooking paneer and bell peppers with fresh ground spices known as kadai masala served with butter naan.",
				price: 280,
				ingredients: "Paneer, Bell Peppers, Spices, Naan",
			},
		],
	},
	{
		category: "CONTINENTAL",
		items: [
			{
				img: "veg1c.jpg",
				name: "Caprese Salad",
				desc: "A fresh salad made with mozzarella, tomatoes, basil, and balsamic glaze.",
				price: 160,
				ingredients: "Mozzarella, Tomatoes, Basil, Balsamic Glaze",
			},
			{
				img: "veg2c.jpg",
				name: "Stuffed Bell Peppers",
				desc: "Bell peppers stuffed with rice, beans, and topped with cheese.",
				price: 220,
				ingredients: "Bell Peppers, Rice, Beans, Cheese",
			},
			{
				img: "veg3c.jpg",
				name: "Vegetable Risotto",
				desc: "A creamy rice dish with a variety of vegetables and Parmesan cheese.",
				price: 250,
				ingredients: "Rice, Vegetables, Parmesan Cheese",
			},
		],
	},
];

const DlVeg = () => {
	const [cartFeedback, setCartFeedback] = useState({});
	const [modal, setModal] = useState({ open: false, content: "" });

	const handleAddToCart = (itemName) => {
		setCartFeedback((prev) => ({ ...prev, [itemName]: true }));
		setTimeout(() => {
			setCartFeedback((prev) => ({ ...prev, [itemName]: false }));
		}, 1200);
	};

	const handleShowIngredients = (ingredients) => {
		setModal({ open: true, content: ingredients });
	};

	const handleCloseModal = () => setModal({ open: false, content: "" });

	return (
		<div style={{ minHeight: "100vh", background: "#101010" }}>
			{/* Back Button removed as per user request */}
			<header
				style={{
					textAlign: "center",
					padding: 20,
					background: "#070707",
					boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
				}}
			>
				<img
					src="logo1.jpg"
					alt="Food Delivery Logo"
					style={{ maxWidth: 180, height: "auto" }}
				/>
			</header>
			<div
				className="menu"
				style={{
					maxWidth: 1200,
					margin: "20px auto",
					padding: 20,
					background: "rgba(255,255,255,0.4)",
					borderRadius: 10,
					boxShadow: "0 0 10px rgba(0,0,0,0.1)",
				}}
			>
				<h1 style={{ textAlign: "center", color: "#060606" }}>[ V ] [ E ] [ G ]</h1>
				{foodData.map((cat) => (
					<div
						className="category"
						key={cat.category}
						style={{ marginBottom: 40 }}
					>
						<h2
							style={{
								color: "#060606",
								marginBottom: 20,
								textAlign: "center",
							}}
						>
							{cat.category}
						</h2>
						<div
							className="items-container"
							style={{
								display: "flex",
								flexWrap: "wrap",
								justifyContent: "center",
								gap: 20,
							}}
						>
							{cat.items.map((item) => (
								<div
									className="food-item"
									key={item.name}
									style={{
										background: "rgba(25,132,32,0.215)",
										borderRadius: 10,
										boxShadow: "0 0 5px rgba(0,0,0,0.2)",
										width: 200,
										padding: 15,
										textAlign: "center",
									}}
								>
									<img
										src={item.img}
										alt={item.name}
										style={{
											width: "100%",
											height: "auto",
											borderRadius: 5,
											marginBottom: 10,
										}}
									/>
									<h3
										style={{
											margin: "10px 0",
											fontSize: 18,
											color: "#101010",
										}}
									>
										{item.name}
									</h3>
									<p style={{ margin: 0, color: "#070707" }}>
										{item.desc}
									</p>
									<button
										style={{
											background: "#007BFF",
											color: "#f7f0f0",
											border: "none",
											padding: "10px 15px",
											margin: "5px 0",
											borderRadius: 5,
											cursor: "pointer",
											fontSize: 14,
											transition: "background 0.3s",
										}}
										onClick={() => handleAddToCart(item.name)}
									>
										{cartFeedback[item.name] ? "Added!" : "Add to Cart"}
									</button>
									<p
										className="price"
										style={{
											fontWeight: "bold",
											color: "#050505",
											margin: "5px 0",
										}}
									>
										₹{item.price}
									</p>
									<button
										className="ingredients-btn"
										style={{
											background: "#28a745",
											color: "#fff",
											border: "none",
											padding: "10px 15px",
											margin: "5px 0",
											borderRadius: 5,
											cursor: "pointer",
											fontSize: 14,
											transition: "background 0.3s",
										}}
										onClick={() => handleShowIngredients(item.ingredients)}
									>
										Ingredients
									</button>
								</div>
							))}
						</div>
					</div>
				))}
			</div>
			{/* Modal for Ingredients */}
			{modal.open && (
				<div
					style={{
						position: "fixed",
						top: 0,
						left: 0,
						width: "100vw",
						height: "100vh",
						background: "rgba(0,0,0,0.4)",
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						zIndex: 2000,
					}}
					onClick={handleCloseModal}
				>
					<div
						style={{
							background: "#fff",
							padding: 32,
							borderRadius: 12,
							minWidth: 260,
							boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
							textAlign: "center",
							position: "relative",
						}}
						onClick={(e) => e.stopPropagation()}
					>
						<h3 style={{ marginBottom: 16 }}>Ingredients</h3>
						<p style={{ color: "#222", fontWeight: 500 }}>
							{modal.content}
						</p>
						<button
							onClick={handleCloseModal}
							style={{
								marginTop: 18,
								background: "#007BFF",
								color: "#fff",
								border: "none",
								borderRadius: 6,
								padding: "8px 18px",
								cursor: "pointer",
							}}
						>
							Close
						</button>
					</div>
				</div>
			)}
		</div>
	);
};

export default DlVeg;
