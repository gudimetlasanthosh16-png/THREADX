from flask import Flask, render_template, request, redirect, url_for, session, jsonify
import mysql.connector
from flask_cors import CORS
import os

app = Flask(__name__)
app.secret_key = 'threadx_secret_key'
CORS(app)

# Database Configuration (Placeholder - User should update these)
db_config = {
    'host': 'localhost',
    'user': 'root',
    'password': '',
    'database': 'threadx_db'
}

def get_db_connection():
    try:
        conn = mysql.connector.connect(**db_config)
        return conn
    except mysql.connector.Error as err:
        print(f"Error: {err}")
        return None

import datetime

def get_product_images():
    products = []
    products_dir = os.path.join(app.root_path, 'static', 'images', 'products')
    if not os.path.exists(products_dir):
        print(f"Directory not found: {products_dir}")
        return products
    
    counter = 1
    # Define some premium names for variety
    styles = ["Luna", "Urban", "Terra", "Nova", "Zenith", "Eco", "Vivid", "Serene", "Oasis", "Peak"]
    items = ["Essential", "Classic", "Premium", "Elite", "Signature", "Heritage", "Flow", "Impact"]

    for root, dirs, files in os.walk(products_dir):
        for file in files:
            if file.lower().endswith(('.png', '.jpg', '.jpeg', '.webp')):
                full_path = os.path.join(root, file)
                rel_path = os.path.relpath(full_path, os.path.join(app.root_path, 'static'))
                url_path = rel_path.replace("\\", "/")
                
                # Check keywords for better naming
                file_lower = file.lower()
                folder_lower = root.lower()
                
                category = "Sustainable Wear"
                item_type = "Garment"
                
                if any(x in file_lower or x in folder_lower for x in ["shirt", "tshirt", "t-shirt", "top"]):
                    category = "Sustainable Top"
                    item_type = "Apparel"
                    base_name = "Organic Tee" if "t-shirt" in file_lower else "Eco Shirt"
                elif any(x in file_lower or x in folder_lower for x in ["pant", "trouser", "jean", "denim"]):
                    category = "Sustainable Bottom"
                    item_type = "Pants"
                    base_name = "Terra Chinos"
                elif any(x in file_lower or x in folder_lower for x in ["short"]):
                    category = "Sustainable Bottom"
                    item_type = "Shorts"
                    base_name = "Hemp Shorts"
                else:
                    base_name = "Circular Piece"

                # Generate a professional name
                style = styles[counter % len(styles)]
                item_adj = items[counter % len(items)]
                name = f"{style} {item_adj} {base_name}"
                
                # Estimated dates
                today = datetime.date.today()
                delivery_date = today + datetime.timedelta(days=3 + (counter % 4))
                return_date = delivery_date + datetime.timedelta(days=30)

                products.append({
                    'id': counter,
                    'name': name,
                    'price': f"{25.00 + (counter % 75):.2f}",
                    'image': f"/static/{url_path}",
                    'category': category,
                    'item_type': item_type,
                    'delivery_date': delivery_date.strftime("%b %d, %Y"),
                    'return_date': return_date.strftime("%b %d, %Y"),
                    'description': f"A high-performance {item_type} crafted from 100% GOTS certified materials. Designed for the modern wardrobe with a focus on durability and infinite recyclability."
                })
                counter += 1
    
    print(f"Total products discovered: {len(products)}")
    return products

# Routes
@app.route('/')
def home():
    return render_template('home.html')

@app.route('/shop')
def shop():
    products = get_product_images()
    print(f"Products found: {len(products)}")
    return render_template('shop.html', products=products)

@app.route('/product/<int:product_id>')
def product_detail(product_id):
    products = get_product_images()
    product = next((p for p in products if p['id'] == product_id), None)
    if product:
        return render_template('product.html', product=product)
    return "Product not found", 404

@app.route('/cart')
def cart():
    return render_template('cart.html')

@app.route('/checkout')
def checkout():
    return render_template('checkout.html')

@app.route('/booking_success')
def booking_success():
    return render_template('booking_success.html')

@app.route('/user_dashboard')
def user_dashboard():
    return render_template('user_dashboard.html')

@app.route('/admin_dashboard')
def admin_dashboard():
    return render_template('admin_dashboard.html')

@app.route('/provider_dashboard')
def provider_dashboard():
    return render_template('provider_dashboard.html')

@app.route('/login')
def login():
    return render_template('login.html')

@app.route('/register')
def register():
    return render_template('register.html')

if __name__ == '__main__':
    app.run(debug=True)
