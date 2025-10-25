import { json } from "express";
import User from "../models/User.js";
import fs from 'fs'
import imagekit from "../configs/imageKit.js";
import Car from "../models/Car.js";
import Booking from "../models/Booking.js";




// Api to change role user
export const changeRoleToOwner = async (req, res) => {
    try {
        const { _id } = req.user
        console.log(_id);
        await User.findByIdAndUpdate({ _id: _id }, { role: "owner" })
        res.json({ success: true, message: "now you can list cars" })
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })

    }
}


// api to list Car


export const addCar = async (req, res) => {
    try {
        const { _id } = req.user;
        let car = JSON.parse(req.body.carData)
        const imageFile = req.file;

        //Upload image to imagekit

        const fileBuffer = fs.readFileSync(imageFile.path)
        const response = await imagekit.upload({
            file: fileBuffer,
            fileName: imageFile.originalname,
            folder: '/cars'
        })

        // optimized through imageKit URL Transformation
        var optimizedImageUrl = imagekit.url({
            path: response.filePath,
            // urlEndpoint: "https://ik.imagekit.io/4ld6trvpy/endpoint/",
            transformation: [
                {width :'1280'}, // width resizing
                {quality :'auto'}, // Auto compression 
                {format : 'webp'} // convert to morden format

            ]
        });


        const image = optimizedImageUrl;
        await Car.create({...car, owner: _id, image})

        res.json({success : true, message : "Car Added"})

    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })

    }
}

//API TO list owner cars
export const getOwnerCars = async (req,res)=>{
    try{
  const { _id } = req.user;
  const cars = await  Car.find({owner:_id})
  res.json({ success: true, cars})

    }catch(error){
        console.log(error.message);
        res.json({ success: false, message: error.message })

    }
}


//API to toggle car availability
export  const toggleCarAvailablity = async(req,res)=>{
    try{
      const {_id} = req.user;
      const {carId} = req.body

      const car=  await Car.findById(carId)
      // const car=  await Car.findById({owner:_id})

      // checking is car belongs to the user
      if(car.owner.toString() !== _id.toString()){
        return res.json({ success:false,message:"Unauthorized"});
      }
      car.isAvailable=!car.isAvailable;
      await car.save()

  
      res.json({success:true,message:"Availablity toggled"})
    }catch(error){
      console.log(error.message);
      res.json({success:false, message: error.message})
    }
}

//API to deletea car
export const deleteCar = async (req, res) => {
  try {
    const { _id } = req.user;
    const { carId } = req.body;

    // ❌ old: const car=  await Car.findById({owner:_id})
    // ✅ fixed: find the car by carId AND owner
    const car = await Car.findOne({ _id: carId, owner: _id });

    // checking if car belongs to the user
    if (!car) {
      return res.json({ success: false, message: "Car not found or unauthorized" });
    }

    car.owner = null;
    car.isAvailable = false;
    await car.save();

    res.json({ success: true, message: "Car removed" });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};



// //API to deletea car
// export  const deleteCar= async(req,res)=>{
//     try{
//       const {_id} = req.user;
//       const {carId} = req.body
//       const car=  await Car.findById({owner:_id})

//       // checking is car belongs to the user
//       if(car.owner.toString() !== _id.toString()){
//         return res.json({ success:false,message:"Unauthorized"});
//       }
//       car.owner=null;
//       car.isAvailable=false;
//       await car.save()

  
//       res.json({success:true,message:" Car removed"})
//     }catch(error){
//       console.log(error.message);
//       res.json({success:false, message: error.message})
//     }
// }

//API to get dahboarad data

export  const getDashboardData= async(req,res)=>{
  try{
    const {_id,role}= req.user;

    if(role !=='owner'){
            return res.json({ success:false,message:"Unauthorized"}); 
    }

    const cars = await Car.find({owner:_id})
    const bookings= await Booking.find({owner:_id}).populate('car').sort({createdAt: -1});

     const  pendingBookings =await Booking.find({owner:_id, status:"pending"})

    const  completedBookings =await Booking.find({owner:_id, status:"confirmed"})


    // Calculate monthleyRevenue from bookings where status is confirmed alsl aplice

    // const monthleyRevenue = bookings.splice().filter(booking => booking.status === 'confirmed').reduce((acc, booking)=> //acc+booking.price,0)

    const monthleyRevenue = bookings
  .filter(b => b.status === 'confirmed')
  .reduce((acc, b) => acc + b.price, 0)


    const dashboardData ={
        totalCars: cars.length,
        totalBookings : bookings.length,
        pendingBookings: pendingBookings.length,
        completedBookings : completedBookings.length,
        recentBooking :bookings.slice(0,3),
        monthleyRevenue 
    }

    res.json({success: true , dashboardData });



  }catch(error){
      console.log(error.message);
      res.json({success:false, message: error.message})

  }
}


// API to update  user image

export const updateUserImage = async (req,res)=>{
    try{
          const {_id,role}= req.user;

        // let car = JSON.parse(req.body.carData)
        const imageFile = req.file;


        //Upload image to imagekit
        const fileBuffer = fs.readFileSync(imageFile.path)
        const response = await imagekit.upload({
            file: fileBuffer,
            fileName: imageFile.originalname,
            folder: '/users'
        })

        // optimized through imageKit URL Transformation
        var optimizedImageUrl = imagekit.url({
            path: response.filePath,
            // urlEndpoint: "https://ik.imagekit.io/4ld6trvpy/endpoint/",
            transformation: [
                {width :'400'}, // width resizing its just profile image
                {quality :'auto'}, // Auto compression 
                {format : 'webp'} // convert to morden format

            ]
        });

        const image = optimizedImageUrl;

        await User.findByIdAndUpdate(_id, {image})
        res.json({success:true, message :"Image Updated"})
          

    }catch(error){
      console.log(error.message);
      res.json({success:false, message: error.message})

  }

}














// imgekit id: https://ik.imagekit.io/4ld6trvpy/path/to/myimage.jpg

// PASSWORD: Qksr4D97jNpdv8@


// Got it 👍 Here are the benefits of using **ImageKit with Multer** in short:

// 1. **Cloud storage** → Images safe, not lost on server crash.
// 2. **CDN** → Faster loading worldwide.
// 3. **Optimization** → Resize, compress, crop via URL.
// 4. **Scalable** → Works better for large apps than local storage.
// 5. **Security** → Signed URLs & access control.

// Would you like me to also make a **1-line comment** that you can paste in your code to remember this?
