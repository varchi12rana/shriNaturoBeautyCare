const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect('mongodb://127.0.0.1:27017/beautysaloon');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    
    // Create a dummy model
    const DummyModel = mongoose.model('Dummy', new mongoose.Schema({ name: String }));
    
    // Insert a record to force database creation
    await DummyModel.create({ name: 'Init Database' });
    console.log('Dummy record inserted. Database beautysaloon is now created.');
    
    // Disconnect
    await mongoose.disconnect();
    console.log('Disconnected.');
  } catch (error) {
    console.error(`Error: ${error.message}`);
  }
};

connectDB();
