require('dotenv').config();
const mongoose = require('mongoose');

// Company model
const CompanySchema = new mongoose.Schema({
  name: String,
  role: String,
  ctc: Number,
  deadline: Date,
  minCgpa: { type: Number, default: 0 },
  branches: [String],
  description: String
}, { timestamps: true });

const Company = mongoose.model('Company', CompanySchema);

async function createDemoCompanies() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/placement-portal');
    console.log('Connected to MongoDB');

    // Clear existing companies
    await Company.deleteMany({});
    console.log('Cleared existing companies');

    // Create demo companies
    const companies = [
      {
        name: 'TechCorp Solutions',
        role: 'Software Engineer',
        ctc: 8.5,
        deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        minCgpa: 7.5,
        branches: ['Computer Science', 'Information Technology', 'Electronics'],
        description: 'Leading technology company specializing in innovative software solutions. We offer excellent growth opportunities and competitive packages.'
      },
      {
        name: 'DataFlow Analytics',
        role: 'Data Scientist',
        ctc: 12.0,
        deadline: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
        minCgpa: 8.0,
        branches: ['Computer Science', 'Mathematics', 'Statistics'],
        description: 'Cutting-edge analytics company working with big data and machine learning. Join us to work on exciting AI projects.'
      },
      {
        name: 'CloudTech Systems',
        role: 'Cloud Engineer',
        ctc: 10.5,
        deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
        minCgpa: 7.0,
        branches: ['Computer Science', 'Information Technology', 'Electronics'],
        description: 'Pioneer in cloud computing solutions. We provide comprehensive training and excellent career growth opportunities.'
      },
      {
        name: 'FinanceFirst Bank',
        role: 'Software Developer',
        ctc: 9.0,
        deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
        minCgpa: 7.5,
        branches: ['Computer Science', 'Information Technology'],
        description: 'Leading financial institution with a strong focus on digital transformation and fintech innovation.'
      },
      {
        name: 'StartupX',
        role: 'Full Stack Developer',
        ctc: 6.5,
        deadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
        minCgpa: 6.5,
        branches: ['Computer Science', 'Information Technology', 'Electronics'],
        description: 'Fast-growing startup in the e-commerce space. Great learning environment with equity options.'
      },
      {
        name: 'AI Innovations',
        role: 'Machine Learning Engineer',
        ctc: 15.0,
        deadline: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000), // 21 days from now
        minCgpa: 8.5,
        branches: ['Computer Science', 'Mathematics', 'Electronics'],
        description: 'Leading AI research company working on next-generation machine learning algorithms and applications.'
      }
    ];

    for (const companyData of companies) {
      const company = new Company(companyData);
      await company.save();
    }

    console.log(`\n✅ Created ${companies.length} demo companies successfully!`);
    console.log('\nDemo Companies:');
    companies.forEach((company, index) => {
      const daysLeft = Math.ceil((company.deadline - new Date()) / (1000 * 60 * 60 * 24));
      console.log(`${index + 1}. ${company.name} - ${company.role} (${company.ctc} LPA) - ${daysLeft} days left`);
    });

  } catch (error) {
    console.error('Error creating demo companies:', error);
  } finally {
    await mongoose.disconnect();
    console.log('\nDisconnected from MongoDB');
  }
}

createDemoCompanies();
