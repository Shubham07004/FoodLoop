const foodModel = require('../models/food.model');
const storageService = require('../services/storage.service');
const likeModel = require("../models/likes.model")
const saveModel = require("../models/save.model")
const { v4: uuid } = require("uuid")



async function createFood(req,res){

    // storage service is used to upload file and get the url
     const fileUploadResult = await storageService.uploadFile(req.file.buffer, uuid())
      
     //create food item in db
    const foodItem = await foodModel.create({
        name: req.body.name,
        description: req.body.description,
        video: fileUploadResult.url,
        foodPartner: req.foodPartner._id
    })


    res.status(201).json({
        message: "food created successfully",
        food: foodItem
    })

  
}



async function getFoodItems(req, res) {
    const foodItems = await foodModel.find({});

    let savedFoodIds = new Set();

    if (req.user && req.user._id) {
        const savedFoods = await saveModel
            .find({ user: req.user._id })
            .select('food');

        savedFoodIds = new Set(
            savedFoods.map(s => s.food.toString())
        );
    }

    const foodItemsWithSaved = foodItems.map(item => ({
        ...item.toObject(),
        isSaved: savedFoodIds.has(item._id.toString())
    }));

    res.status(200).json({
        message: "Food items fetched successfully",
        foodItems: foodItemsWithSaved
    });
}




async function likeFood(req, res) {
    const { foodId } = req.body;
    const user = req.user;

    const isAlreadyLiked = await likeModel.findOne({
        user: user._id,
        food: foodId
    })

    if (isAlreadyLiked) {
        await likeModel.deleteOne({
            user: user._id,
            food: foodId
        })

        await foodModel.findByIdAndUpdate(foodId, {
            $inc: { likeCount: -1 }
        })

        return res.status(200).json({
            message: "Food unliked successfully"
        })
    }

    const like = await likeModel.create({
        user: user._id,
        food: foodId
    })

    await foodModel.findByIdAndUpdate(foodId, {
        $inc: { likeCount: 1 }
    })

    res.status(201).json({
        message: "Food liked successfully",
        like
    })

}

async function saveFood(req, res) {

    const { foodId } = req.body;
    const user = req.user;

    const isAlreadySaved = await saveModel.findOne({
        user: user._id,
        food: foodId
    })

    if (isAlreadySaved) {
        await saveModel.deleteOne({
            user: user._id,
            food: foodId
        })

        await foodModel.findByIdAndUpdate(foodId, {
            $inc: { savesCount: -1 }
        })

        return res.status(200).json({
            message: "Food unsaved successfully"
        })
    }

    const save = await saveModel.create({
        user: user._id,
        food: foodId
    })

    await foodModel.findByIdAndUpdate(foodId, {
        $inc: { savesCount: 1 }
    })

    res.status(201).json({
        message: "Food saved successfully",
        save
    })

}

async function getSavedFoods(req, res) {
    const user = req.user;

    const savedFoods = await saveModel.find({ user: user._id }).populate('food');

    res.status(200).json({
        message: "Saved foods fetched successfully",
        savedFoods
    })
}




module.exports = {
    createFood,
    getFoodItems,
      likeFood,
      saveFood,
      getSavedFoods,
       
    
}