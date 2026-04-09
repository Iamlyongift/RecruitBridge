const mongoose = require('mongoose');

const certificationSchema ={
  certificationId: {
    type: String,  
},
  name: {
    type: String,
    required: true,
  },
  issuingOrganization: {
    type: String,
    required: true,
  },
  issueDate: {
    type: String,
    required: true,
  },
  expirationDate: {
    type: String,
    required: true,
  },
  credentialId: {
    type: String,
    required: false,
  },
  credentialUrl: {
    type: String,
    required: false,
  },
};

// const Certification = mongoose.model('Certification', certificationSchema);

module.exports = certificationSchema;
