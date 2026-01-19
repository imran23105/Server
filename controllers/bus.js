import Bus from "../models/bus.js"

export const getBusDetails=async(req,res)=>{
    try{
        const {busId}=req.params;
        if(!busId){
            return res.status(400).json({error:"Bus Id is Required"})
        }
        const bus=await Bus.findOne({busId})

        if(!bus){
            return res.status(404).json({error:"Bus not Found"});
        }

        res.status(200).json({
            success:true,
            data:{
                busId: bus.busId,
                from: bus.from,
                to: bus.to,
                departureTime: bus.departureTime,
                arrivalTime: bus.arrivalTime,
                duration: bus.duration,
                availableSeats: bus.availableSeats,
                price: bus.price,
                originalPrice: bus.originalPrice,
                company: bus.company,
                busType: bus.busType,
                rating: bus.rating,
                totalReviews: bus.totalReviews,
                badges: bus.badges,
                seats: bus.seats
            }
        })

    } catch(error){

    }
}

export const searchBus=async(req,res)=>{
    try{
        const {from , to ,date}=req.body;
        if(!from || !date || !to){
            return res.status(400).json({error:"From to and date are required"})
        }
        const selectedDate=new Date(date);
        const startOfDate=new Date(selectedDate.setHours(0,0,0,0));
        const endOfDate=new Date(selectedDate.setHours(23,59,59,999));

        const buses=await Bus.find({
            from,
            to,
            departureTime:{$gte:startOfDate , $lte:endOfDate},
        })
        res.status(200).json({success:true, date:buses})

    }catch(error){
        console.error("Error in searching Buses",error)
        res.status(500).json({error:"Internal Server Error"});
    }
}

