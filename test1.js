 function Validation_infos() {
    let firstname = document.getElementById("firstname").value;
    let lastname = document.getElementById("lastname").value;
    let age = document.getElementById("age").value;
    let phone = document.getElementById("phone").value ;
    let email = document.getElementById("email").value ;
    let address = document.getElementById("address").value ;
    let password = document.getElementById("password").value ;
    let confirmPassword = document.getElementById("confirmPassword").value ;
    let wilaya = document.getElementById("wilaya").value ;
    let gender = document.querySelector('input[name="gender"]:checked');
    if ( firstname === "" || lastname === "" || email === "" || address === "" ||
        age==="" || phone === "" || confirmPassword === "" || password === "" || wilaya === "") {
        alert("Please fill in all required fields.");
        return false;
    }
    if (age < 17 || age > 100) {
        alert("Age must be between 17 and 100.");
        return false;
    }
    if (phone.length<10) {
        alert("Phone number must contain  10 digits.");
        return false;
    }

    if (password.length < 8) {
        alert("Password must be at least 8 characters.");
        return false;
    }

    let parts = email.split("@");
    if (parts.length !== 2 || parts[0].length < 5) {
        alert("Email must contain at least 5 characters before '@'.");
        return false;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return false;
    }

    alert("wwelcome to TiendaBella!");
    return true;
}
function Validation_login() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
     

    if (email === "" || password === "") {
         alert("please enter the fields ");
        return false;
    }
    return true;
}
 function validation_order() {
    let vondeur_prod = document.getElementById("vondeur_prod").value;
    let prix_prod = document.getElementById("prix_prod").value;
    let Ref_prod = document.getElementById("Ref_prod").value;
    let qty = document.getElementById("qty").value;
    let colors = document.querySelectorAll('input[name="color_prd"]:checked');
    if (vondeur_prod === "" || prix_prod === "" || Ref_prod === "") {
        alert("Please fill in all the fields!");
        return false;
    }

    if (colors.length === 0) {
        alert("You must select at least one color!");
        return false;
    }

    if (qty <= 0) {
        alert("Quantity must be at least 1.");
        return false;
    }

    alert("Order submitted successfully!");
    return true;
}
function delete_fields(){
    let vondeur_prod= document.getElementById("vondeur_prod").value="";
    let prix_prod=document.getElementById("prix_prod").value="";
    let Ref_prod=document.getElementById("Ref_prod").value="";


}
const params = new URLSearchParams(window.location.search);
const name = params.get('name');
const price = params.get('price');
const image = params.get('image');
if (name && price && image) {
    document.getElementById('product-name').textContent = name;
    document.getElementById('product-price').textContent = price + ' DZD';
    document.getElementById('product-image').src = image;
}
        window.onload = function () {
            const params = new URLSearchParams(window.location.search);

            const imgSrc = params.get('img');
            const prodName = params.get('name');
            const prodPrice = params.get('price');

            if (imgSrc) {
                document.getElementById("productImage").src = imgSrc;
                document.getElementById("product_image").value = imgSrc;
                document.getElementById("product-image").src = imgSrc;
            }

            if (prodName) {
                document.getElementById("product_name").value = prodName;
                document.getElementById("product-name").textContent = prodName;
            }

            if (prodPrice) {
                document.getElementById("product_price").value = prodPrice + " DZD";
                document.getElementById("product-price").textContent = prodPrice + " DZD";
            }
        }
