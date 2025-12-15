const restaurantModel = require("../models/restaurantModel");

const createResturantController = async (req, res) => {
  try {
    const {
      title,
      imageUrl,
      foods,
      time,
      pickup,
      delivery,
      isOpen,
      logoUrl,
      rating,
      ratingCount,
      coords
    } = req.body;
    // validation
    if (!title || !coords) {
      return res.status(500).send({
        success: false,
        message: "Nama dan alamat wajib diisi",
      });
    }
    const newRestaurant = new restaurantModel({
      title,
      imageUrl,
      foods,
      time,
      pickup,
      delivery,
      isOpen,
      logoUrl,
      rating,
      ratingCount,
      coords,
    });

    await newRestaurant.save();

    res.status(200).send({
      success: true,
      message: "Create Restaurant berhasil",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error In Create Resturant api",
      error,
    });
  }
};
const updateRestaurantController = async (req, res) => {
  try {
    const {
      title,
      imageUrl,
      foods,
      time,
      pickup,
      delivery,
      isOpen,
      logoUrl,
      rating,
      ratingCount,
      coords
    } = req.body;
    // validation
    if (!title || !coords) {
      return res.status(500).send({
        success: false,
        message: "Nama dan alamat wajib diisi",
      });
    }
    // const newRestaurant = new restaurantModel({
    //   title,
    //   imageUrl,
    //   foods,
    //   time,
    //   pickup,
    //   delivery,
    //   isOpen,
    //   logoUrl,
    //   rating,
    //   ratingCount,
    //   coords,
    // });
    const restaurant = restaurantModel.findById(req.params.id)
    if(restaurant){
      if(title){
        restaurant.title = title
      }
      if(imageUrl){
        restaurant.imageUrl = imageUrl
      }
      if(foods){
        restaurant.foods = foods
      }
      if(time){
        restaurant.time = time
      }
      if(pickup){
        restaurant.pickup = pickup
      }
      if(delivery){
        restaurant.delivery = delivery
      }
      if(isOpen){
         restaurant.isOpend = isOpen
      }
      if(logoUrl){
        restaurant.logoUrl = logoUrl
      }
      if(rating){
        restaurant.rating = rating
      }
      if(ratingCount){
        restaurant.ratingCount = ratingCount
      }
      if(coords){
        restaurant.coords = coords
      }
      await restaurant.save()
    }

    await restaurant.save();

    res.status(200).send({
      success: true,
      message: "Update Restaurant berhasil",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error In Create Resturant api",
      error,
    });
  }
};

const getAllRestaurantController = async (req, res) => {
  try {
    const restaurants = await restaurantModel.find({});
    if (!restaurants) {
      return res.status(500).send({
        success: false,
        message: "Restaurant tidak tersedia",
      });
    }

    res.status(200).send({
      success: true,
      totalCount: restaurants.length,
      restaurants,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error In Get All Resturant api",
      error,
    });
  }
};
const getRestaurantByIdController = async (req, res) => {
  try {
    const restaurantId = req.params.id
    const restaurant = await restaurantModel.findById(restaurantId);
    if (!restaurant) {
      return res.status(500).send({
        success: false,
        message: "Restaurant tidak ditemukan",
      });
    }

    res.status(200).send({
      success: true,
      restaurant,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error In Get Resturant API",
      error,
    });
  }
};

const deleteRestaurantController = async (req, res) => {
    try {

        const restaurantId = req.params.id
        if(!restaurantId){
            return res.status(500).send({
                success: false,
                message: "Restaurant tidak ditemukan atau id tidak tersedia",
            });
        }

        await restaurantModel.findByIdAndDelete(restaurantId)
        
        res.status(200).send({
            success: true,
            message: 'Delete restaurant berhasil'
        })
        
        
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            message: "Error pada API user",
            error
        })
    }
}
module.exports = { createResturantController , getAllRestaurantController, getRestaurantByIdController, updateRestaurantController, deleteRestaurantController};
