const mongoose=require('mongoose');
const statusHistorySchema=new mongoose.Schema(
    {
        status:{
            type:String,
            enum:['Reported','In Progress','Resolved','Rejected'],
            required:true,
        },
        changedBy:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'User',
            required:true,
        },
        note:{
            type:String,
            trim:true,
            default:'',
        },
        changedAt:{
            type:Date,
            default:Date.now,
        },
    },
    {_id:false}
);
const ComplaintSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true,
        trim:true,
    },
    description:{
        type:String,
        required:[true,'Descripton is required'],
        trim:true,
    },
    category:{
        type:String,
        enum:['hostel','lab','wifi','classroom','canteen','other'],
        default:'other',
    },
    location:{
        type:String,
        required:[true,'Location is required'],
        trim:true,
    },
    Status:{
        type:String,
        enum:['Reported','In Progress','Resolved','Rejected'],
        default:'Reported'
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,ref:'User',
        required:true
    },
    statusHistory:{
        type:[statusHistorySchema],
        default:[],

    },
},
{
    timestamps:true,
}

);

module.exports=mongoose.model('Complaint',ComplaintSchema);