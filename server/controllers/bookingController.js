// Function to check availablity for given date 
import Booking from "../models/Booking.js"
import Car from "../models/Car.js"

const checkAvailablity = async (car, pickupDate, returnDate) => {
  const bookings = await Booking.find({
    car,
    pickupDate: { $lte: returnDate },
    returnDate: { $gte: pickupDate },

  })
  return bookings.length === 0
}


// API to check Function to check availablity for given date and location 

export const checkAvailablityofCar = async (req, res) => {
  try {
    const { location, pickupDate, returnDate } = req.body
    // fetch all cars available for the given location 

    const cars = await Car.find({ location, isAvailable: true })
    //check car availability for the gicven data range using promise
    const availableCarsPromises = cars.map(async (car) => {
      console.log("from controller bookings", car)
      const isAvailable = await checkAvailablity(car._id, pickupDate, returnDate)
      return { ...car._doc, isAvailable: isAvailable }
    })

    let availableCars = await Promise.all(availableCarsPromises);
    availableCars = availableCars.filter(car => car.isAvailable === true)

    res.json({ success: true, availableCars })

  }


  catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message })

  }
}

//APII to create Booking
export const createBooking = async (req, res) => {
  try {
    const { _id } = req.user;
    const { car, pickupDate, returnDate } = req.body;
    const isAvailable = await checkAvailablity(car, pickupDate, returnDate)

    if (!isAvailable) {
      return res.json({ success: false, message: "Car is not available" })
    }

    const carData = await Car.findById(car)

    // Calculate price based on pickupdate and returndate
    const picked = new Date(pickupDate);
    const returned = new Date(returnDate);
    const noOfDays = Math.ceil((returned - picked) / (1000 * 60 * 60 * 24))
    const price = carData.pricePerDay * noOfDays;

    await Booking.create({ car, owner: carData.owner, user: _id, pickupDate, returnDate, price })

    res.json({ success: true, message: "Booking  Created" })
  }

  catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message })

  }

}



// Api to list user booking

export const getUserBooking = async (req, res) => {

  try {
    const { _id } = req.user;
    const bookings = await Booking.find({ user: _id }).populate("car").sort({ createAt: -1 })

    res.json({ success: true, bookings })


  }
  catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message })

  }
}


//api to get owner bookings
export const getOwnerBooking = async (req, res) => {

  try {
    if (req.user.role !== 'owner') {
      console.log(req.user.role);

      return res.json({ success: false, message: "Unauthorized1" });

    }

    const bookings = await Booking.find({owner: req.user._id}) 
    .populate('car user').select("-user.password").sort({createAt:-1})
    // const bookings = await Booking.find({ owner: req.user._id })
    //   .populate("car user")
    //   .select("-user.password")
    //   .sort({ createdAt: -1 });
    

    res.json({ success: true, bookings })

  }
  catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message })

  }
}

// API to change booking status 

//api to get owner bookings
export const changeBookingStatus = async (req, res) => {

  try {
    const { _id } = req.user;
    const { bookingId, status } = req.body

    const booking = await Booking.findById(bookingId)


    if (booking.owner.toString() !== _id.toString()) {
      return res.json({ success: false, message: "Unauthorized2" })

    }

    booking.status = status;
    await booking.save()

    res.json({ success: true, message: "Status Upadated" })
  }
  catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message })

  }
}
