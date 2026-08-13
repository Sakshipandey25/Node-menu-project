const menuModel = require('../model/menu/menuModel');

const menuCreateController = async (req, res) => {
    console.log(" Create controller Called");

    try {
        const{ name,price,description,category,isAvailable} = req.body;

    const menu = await menuModel.create({
        name,
        price,
        description,
        category,
        isAvailable
    })

    res.status(200).json({Message : "Menu Item Created Succesfully"})
    } catch (error) {
        console.log("error in create controller", error);
    }

    

}

const menuFetchController = async (req, res) => {
    try {
const fetchedMenuItem = await menuModel.find()

return res.status(200).json({message: "menu item fetched sucessfullu", data: fetchedMenuItem})
    } catch (err) {
        console.log("error in fetch controller", err);
    }
}

const menuSingleFetchController = async (req, res) => {
    try{
        const {id} = req.params;
        const singleMenusItem = await menuModel.findById(id)

        return res.status(200).json({message: "menu item fetched sucessfulluy", data: singleMenusItem})
    } catch (error){
        console.log("error in single fetch controller", err);
    }
}

    const menuUpdateController = async (req, res) => {
        try{
            const { id } = req.params;
            const {name, price, description, category, isAvailable} = req.body;
        const updateMenuItem = await menuModel.findByIdAndUpdate(id,{name,price,description,category,isAvailable});
          
        return res.status(200).json({message: "menu item upddated sucessfully", data: updateMenuItem})
    }catch (error) {
        console.log("error in update controller", error);
    }
}

    const menuRemoveController = async (req, res) => {
        try{
            const { id } = req.params;
            const removeMenuItem = await menuModel.findByIdAndDelete(id)

            return res.status(200).json({message: "menu item deleted sucessfully", data: removeMenuItem})
        } catch (error) {
            console.log("error in deleted controller");
        }
}

module.exports = {menuCreateController,menuFetchController,menuSingleFetchController,menuUpdateController,menuRemoveController}