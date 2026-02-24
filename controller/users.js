const User = require("../models/user");
module.exports.renderSignupForm = (req, res) => {
    res.render("users/signup");
}

// module.exports.signup = async (req, res) => {
//     try {
//         let { username, email, password } = req.body;
//         const newUser = new User({
//             email, username
//         })
//         const registeredUser = await User.register(newUser, password);
//         console.log(registeredUser);

//         //if user is new and he just signed up then automatucally login the user 
//         req.login(registeredUser , (err)=>{
//             if(err){
//                 return next(err);
//             }
//             req.flash("success" , "welcome to Airbnb")
//             res.redirect("/listings");
//         })
        
//         res.redirect("/listings");

//     } catch (err) {
//         req.flash("error", err);
//         res.redirect("/signup");
//     }

// };
module.exports.signup = async (req, res, next) => {
    try {
        const { username, email, password } = req.body;

        const newUser = new User({ email, username });

        const registeredUser = await User.register(newUser, password);

        req.login(registeredUser, (err) => {
            if (err) return next(err);

            req.flash("success", "Welcome to Airbnb!");
            res.redirect("/listings");
        });

    } catch (err) {
        req.flash("error", err.message);
        res.redirect("/signup");
    }
};


module.exports.renderLoginForm = (req , res)=>{
    res.render("users/login.ejs")
}



module.exports.login = async(req , res )=>{
    req.flash("success", "welcome to airbnb")
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl)
}


module.exports.logout = (req, res , next)=>{
    req.logout((err)=>{
        if(err){
            next(err);
        }
        req.flash("success" , "logged out")
        res.redirect("/listings");
    })
}