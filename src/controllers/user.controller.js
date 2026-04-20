
import ProductModel from "../models/product.model.js";
import UserModel from "../models/user.model.js";

export default class userController {
    getRegister(req, res) {
        res.render('register');
    }

    getLogin(req, res) {
        res.render('login',
            { errorMessage: null });
    }

    postRegister(req, res) {
        const { name, email, password } = req.body;
        UserModel.add(name, email, password);
        res.render('login', {
            errorMessage: null
        });
    }

    postLogin(req, res) {
        const { email, password } = req.body;
        const value = UserModel.checkCredentials(email, password);
        if (value) {
            req.session.userEmail = email;
            var products = ProductModel.getAll();
            res.render("index", { products, userEmail: req.session.userEmail });
        } else {
            return res.render('login', {
                errorMessage: "Invalid Credentials"
            })
        }
    }
    logout(req, res) {
        req.session.destroy((err) => {
            if (err) {
                console.log(err);
            } else {
                res.redirect('/login');
            }
        });

    }

}
