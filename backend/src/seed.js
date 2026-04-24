import mongoose from 'mongoose';
import crypto from 'crypto';

const hash = (p) => crypto.createHash('sha256').update(p).digest('hex');

const UserSchema = new mongoose.Schema({ name:String, email:String, password:String, role:String, phone:String, unitId:{ type:mongoose.Schema.Types.ObjectId, default:null }, createdAt:{ type:Date, default:Date.now } });
const BuildingSchema = new mongoose.Schema({ name:String, address:String, floors:Number, managerId:mongoose.Schema.Types.ObjectId, createdAt:{ type:Date, default:Date.now } });
const UnitSchema = new mongoose.Schema({ unitNumber:String, buildingId:mongoose.Schema.Types.ObjectId, floor:Number, residentId:{ type:mongoose.Schema.Types.ObjectId, default:null }, createdAt:{ type:Date, default:Date.now } });
const CategorySchema = new mongoose.Schema({ name:String, description:String, createdAt:{ type:Date, default:Date.now } });
const WorkOrderSchema = new mongoose.Schema({ title:String, description:String, unitId:mongoose.Schema.Types.ObjectId, residentId:mongoose.Schema.Types.ObjectId, technicianId:{ type:mongoose.Schema.Types.ObjectId, default:null }, status:{ type:String, default:'NEW' }, priority:String, category:String, blockedReason:{ type:String, default:null }, completedAt:{ type:Date, default:null }, createdAt:{ type:Date, default:Date.now } });

const User      = mongoose.models.User      || mongoose.model('User', UserSchema);
const Building  = mongoose.models.Building  || mongoose.model('Building', BuildingSchema);
const Unit      = mongoose.models.Unit      || mongoose.model('Unit', UnitSchema);
const Category  = mongoose.models.Category  || mongoose.model('Category', CategorySchema);
const WorkOrder = mongoose.models.WorkOrder || mongoose.model('WorkOrder', WorkOrderSchema);

export async function seedIfEmpty() {
    const count = await User.countDocuments();
    if (count > 0) {
        console.log('Database already has data — skipping seed');
        return;
    }

    console.log('Empty database — seeding...');

    const users = await User.insertMany([
        { name:'Alice Nguyen',  email:'alice@example.com',  password:hash('password123'), role:'resident',   phone:'416-555-0101' },
        { name:'David Park',    email:'david@example.com',  password:hash('password123'), role:'resident',   phone:'416-555-0104' },
        { name:'Bob Martinez',  email:'bob@example.com',    password:hash('password123'), role:'manager',    phone:'416-555-0102' },
        { name:'Sarah Kim',     email:'sarah@example.com',  password:hash('password123'), role:'manager',    phone:'416-555-0105' },
        { name:'Carol Chen',    email:'carol@example.com',  password:hash('password123'), role:'technician', phone:'416-555-0103' },
        { name:'Mike Thompson', email:'mike@example.com',   password:hash('password123'), role:'technician', phone:'416-555-0106' },
    ]);
    const [alice, david, bob, sarah, carol, mike] = users;

    const buildings = await Building.insertMany([
        { name:'Maple Tower',    address:'100 King St W, Toronto, ON', floors:20, managerId:bob._id },
        { name:'Elm Residences', address:'250 Queen St E, Toronto, ON', floors:12, managerId:sarah._id },
    ]);
    const [maple, elm] = buildings;

    const units = await Unit.insertMany([
        { unitNumber:'101', buildingId:maple._id, floor:1, residentId:alice._id },
        { unitNumber:'205', buildingId:maple._id, floor:2, residentId:null },
        { unitNumber:'310', buildingId:maple._id, floor:3, residentId:null },
        { unitNumber:'102', buildingId:elm._id,   floor:1, residentId:david._id },
        { unitNumber:'204', buildingId:elm._id,   floor:2, residentId:null },
        { unitNumber:'308', buildingId:elm._id,   floor:3, residentId:null },
    ]);
    const [unit101,,, unit102] = units;

    await Category.insertMany([
        { name:'plumbing',   description:'Water, pipes, drains, and faucets' },
        { name:'electrical', description:'Lights, outlets, circuit breakers' },
        { name:'hvac',       description:'Heating, cooling, and ventilation' },
        { name:'appliance',  description:'Built-in appliances like stove, fridge' },
    ]);

    await WorkOrder.insertMany([
        { title:'Leaking kitchen faucet',  description:'Kitchen faucet dripping nonstop.',     unitId:unit101._id, residentId:alice._id, technicianId:null,     status:'NEW',        priority:'MEDIUM', category:'plumbing' },
        { title:'Broken hallway light',    description:'Hallway light flickers constantly.',   unitId:unit101._id, residentId:alice._id, technicianId:carol._id, status:'IN_PROCESS', priority:'LOW',    category:'electrical' },
        { title:'AC unit not cooling',     description:'AC makes noise but blows warm air.',   unitId:unit102._id, residentId:david._id, technicianId:mike._id,  status:'BLOCKED',    priority:'HIGH',   category:'hvac', blockedReason:'Waiting on compressor part.' },
        { title:'Dishwasher not draining', description:'Standing water after every cycle.',    unitId:unit101._id, residentId:alice._id, technicianId:carol._id, status:'DONE',       priority:'MEDIUM', category:'appliance', completedAt:new Date() },
        { title:'Water leak from ceiling', description:'Water dripping from bathroom ceiling.',unitId:unit102._id, residentId:david._id, technicianId:null,      status:'NEW',        priority:'URGENT', category:'plumbing' },
    ]);

    console.log('✅ Seed complete — test accounts (password: password123):');
    console.log('   alice@example.com (resident) | bob@example.com (manager) | carol@example.com (technician)');
}