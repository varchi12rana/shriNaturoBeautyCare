const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Service = require('./models/Service');

dotenv.config();

const newHairServices = [
  // Haircuts
  { name: 'Blunt Bangs', category: 'Hair', subCategory: 'Haircut', price: 1500, duration: 45, rating: 4.8, description: 'Chic blunt bangs for a modern look.', image: '/images/haircuts/Blunt Bangs.jpg' },
  { name: 'Curtain Bangs', category: 'Hair', subCategory: 'Haircut', price: 1600, duration: 45, rating: 4.9, description: 'Soft face-framing curtain bangs.', image: '/images/haircuts/Curtain Bangs.jpg' },
  { name: 'Lob (Long Bob)', category: 'Hair', subCategory: 'Haircut', price: 1800, duration: 50, rating: 4.7, description: 'A versatile long bob.', image: '/images/haircuts/Lob (Long Bob).jpg' },
  { name: 'Pixie Cut', category: 'Hair', subCategory: 'Haircut', price: 1200, duration: 45, rating: 4.8, description: 'A bold, short pixie cut.', image: '/images/haircuts/Pixie Cut.jpg' },
  { name: 'Shag Cut', category: 'Hair', subCategory: 'Haircut', price: 2000, duration: 60, rating: 4.9, description: 'Textured, retro shag cut.', image: '/images/haircuts/Shag Cut.jpg' },
  { name: 'U-Cut', category: 'Hair', subCategory: 'Haircut', price: 1500, duration: 45, rating: 4.6, description: 'Classic U-shape back profile.', image: '/images/haircuts/U-Cut.jpg' },
  { name: 'V-Cut', category: 'Hair', subCategory: 'Haircut', price: 1700, duration: 50, rating: 4.7, description: 'Sharp V-shape back profile.', image: '/images/haircuts/V-Cut.jpg' },
  { name: 'Wispy Bangs', category: 'Hair', subCategory: 'Haircut', price: 1400, duration: 40, rating: 4.8, description: 'Light, feathered bangs.', image: '/images/haircuts/Wispy Bangs.jpg' },
  { name: 'Wolf Cut', category: 'Hair', subCategory: 'Haircut', price: 2200, duration: 60, rating: 5.0, description: 'Trendy blend of shag and mullet.', image: '/images/haircuts/Wolf Cut.jpg' },
  { name: 'Butterfly Cut', category: 'Hair', subCategory: 'Haircut', price: 2500, duration: 75, rating: 4.9, description: 'Voluminous layers imitating butterfly wings.', image: '/images/haircuts/butterfly cut.jpg' },
  { name: 'Layer Cuts', category: 'Hair', subCategory: 'Haircut', price: 1800, duration: 60, rating: 4.8, description: 'Classic layers for movement and volume.', image: '/images/haircuts/layer cuts.jpg' },

  // Hairstyles (Generic names since files are 1.jpg to 11.jpg)
  { name: 'Bridal Updo', category: 'Hair', subCategory: 'Hair style', price: 4500, duration: 90, rating: 5.0, description: 'Elegant updo for weddings.', image: '/images/hairstyles/1.jpg' },
  { name: 'Beach Waves', category: 'Hair', subCategory: 'Hair style', price: 2000, duration: 60, rating: 4.8, description: 'Effortless, messy-chic waves.', image: '/images/hairstyles/2.jpg' },
  { name: 'Sleek Straight', category: 'Hair', subCategory: 'Hair style', price: 1500, duration: 45, rating: 4.6, description: 'Silky smooth, pin-straight style.', image: '/images/hairstyles/3.jpg' },
  { name: 'Messy Bun', category: 'Hair', subCategory: 'Hair style', price: 1200, duration: 30, rating: 4.7, description: 'Relaxed, romantic bun.', image: '/images/hairstyles/4.jpg' },
  { name: 'Braided Crown', category: 'Hair', subCategory: 'Hair style', price: 2500, duration: 60, rating: 4.9, description: 'Bohemian halo braid.', image: '/images/hairstyles/5.jpg' },
  { name: 'Hollywood Waves', category: 'Hair', subCategory: 'Hair style', price: 3000, duration: 75, rating: 5.0, description: 'Glamorous sculpted waves.', image: '/images/hairstyles/6.jpg' },
  { name: 'High Ponytail', category: 'Hair', subCategory: 'Hair style', price: 1400, duration: 30, rating: 4.5, description: 'Sleek, snatched ponytail.', image: '/images/hairstyles/7.jpg' },
  { name: 'Half-Up Half-Down', category: 'Hair', subCategory: 'Hair style', price: 1800, duration: 45, rating: 4.8, description: 'Hair pulled back but flowing long.', image: '/images/hairstyles/8.jpg' },
  { name: 'Fishtail Braid', category: 'Hair', subCategory: 'Hair style', price: 1600, duration: 45, rating: 4.7, description: 'Intricate, textured braid.', image: '/images/hairstyles/9.jpg' },
  { name: 'Twisted Chignon', category: 'Hair', subCategory: 'Hair style', price: 2200, duration: 50, rating: 4.9, description: 'Elegantly twisted low knot.', image: '/images/hairstyles/10.jpg' },
  { name: 'Soft Curls', category: 'Hair', subCategory: 'Hair style', price: 1800, duration: 50, rating: 4.8, description: 'Bouncy, soft, voluminous curls.', image: '/images/hairstyles/11.jpg' },

  // Hair Treatments
  { name: 'Hair Massage', category: 'Hair', subCategory: 'Hair treatment', price: 800, duration: 30, rating: 4.8, description: 'Relaxing scalp and hair massage.', image: '' },
  { name: 'Medicine Hair Spa', category: 'Hair', subCategory: 'Hair treatment', price: 2500, duration: 60, rating: 4.9, description: 'Therapeutic hair spa with medicinal oils.', image: '' },
  { name: 'Smoothning', category: 'Hair', subCategory: 'Hair treatment', price: 4000, duration: 120, rating: 4.7, description: 'Silky smooth hair straightening treatment.', image: '' },
  { name: 'Hair Spa', category: 'Hair', subCategory: 'Hair treatment', price: 1500, duration: 45, rating: 4.6, description: 'Rejuvenating and nourishing hair spa.', image: '' },
  { name: 'Keratin Treatment', category: 'Hair', subCategory: 'Hair treatment', price: 5000, duration: 150, rating: 4.9, description: 'Protein-rich smoothing treatment.', image: '' },
  { name: 'Rebonding', category: 'Hair', subCategory: 'Hair treatment', price: 4500, duration: 180, rating: 4.8, description: 'Permanent hair straightening.', image: '' },
  { name: 'Repair Hair', category: 'Hair', subCategory: 'Hair treatment', price: 3000, duration: 60, rating: 4.7, description: 'Intensive damage repair treatment.', image: '' },
  { name: 'Shirodhara', category: 'Hair', subCategory: 'Hair treatment', price: 2000, duration: 45, rating: 5.0, description: 'Traditional Ayurvedic warm oil treatment.', image: '' },
  { name: 'Protein Hair Spa', category: 'Hair', subCategory: 'Hair treatment', price: 1800, duration: 60, rating: 4.8, description: 'Deep conditioning protein mask.', image: '' }
];

const seedDB = async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/beautysaloon');
    console.log('MongoDB Connected');

    await Service.deleteMany(); // Clear existing services
    await Service.insertMany(newHairServices);

    console.log('Database Seeded Successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedDB();
