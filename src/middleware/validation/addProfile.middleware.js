const { body, validationResult } = require("express-validator");
const Profile = require("../../models/user.model");

exports.validateProfile = [
    body("name").notEmpty().withMessage("Name is required"),
    body("phoneNumber")
        .notEmpty().withMessage("Phone number is required")
        .custom(async (value) => {
            const existingProfile = await Profile.findOne({ phoneNumber: value });
            if (existingProfile) {
                throw new Error("Phone number is already in use");
            }
        }),
    body("email")
        .isEmail().withMessage("Invalid email address")
        .custom(async (value) => {
            const existingProfile = await Profile.findOne({ email: value });
            if (existingProfile) {
                throw new Error("Email is already in use");
            }
        }),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters long"),
    body("role").isIn(["admin", "talent", "recruiter"]).withMessage("Invalid role"),
    body("status").isIn(["interested", "shortlisted", "rejected", "accepted"]).withMessage("Invalid status"),
    body("profilePhoto").optional().isString().withMessage("Profile photo must be a string"),
    body("resume").optional().isString().withMessage("Resume must be a string"),
    body("jobTitle").optional().isArray().withMessage("Job title must be an array"),
    body("careerSummary").optional().isString().withMessage("Career summary must be a string"),
    body("firstName").optional().isString().withMessage("First name must be a string"),
    body("lastName").optional().isString().withMessage("Last name must be a string"),
    body("linkedinUrl").optional().isURL().withMessage("LinkedIn URL must be a valid URL"),
    body("address").optional().isString().withMessage("Address must be a string"),
    body("profileSummary.strength").optional().isString().withMessage("Strength must be a string"),
    body("profileSummary.weakness").optional().isString().withMessage("Weakness must be a string"),
    body("education").optional().isArray().withMessage("Education must be an array"),
    body("education.*.school").notEmpty().withMessage("School is required for education"),
    body("education.*.degree").notEmpty().withMessage("Degree is required for education"),
    body("education.*.fieldOfStudy").notEmpty().withMessage("Field of study is required for education"),
    body("education.*.startDate").notEmpty().withMessage("Start date is required for education"),
    body("education.*.endDate").optional().isString().withMessage("End date must be a string"),
    body("education.*.grade").optional().isString().withMessage("Grade must be a string"),
    body("education.*.activitiesAndSocieties").optional().isArray().withMessage("Activities and societies must be an array"),
    body("education.*.description").optional().isString().withMessage("Description must be a string"),
    body("industry").isIn(["Technology", "Finance", "Healthcare", "Education", "Manufacturing"]).withMessage("Invalid industry"),
    body("availableForWork").optional().isBoolean().withMessage("Available for work must be a boolean"),
    body("skills").optional().isArray().withMessage("Skills must be an array"),
    body("portfolioLink").optional().isURL().withMessage("Portfolio link must be a valid URL"),
    body("additionalPortfolioLink").optional().isURL().withMessage("Additional portfolio link must be a valid URL"),
    body("experience.label").optional().isString().withMessage("Experience label must be a string"),
    body("experience.value").optional().isString().withMessage("Experience value must be a string"),
    body("experiences").optional().isArray().withMessage("Experiences must be an array"),
    body("experiences.*.title").notEmpty().withMessage("Title is required for experience"),
    body("experiences.*.employmentType").notEmpty().withMessage("Employment type is required for experience"),
    body("experiences.*.companyName").notEmpty().withMessage("Company name is required for experience"),
    body("experiences.*.country").notEmpty().withMessage("Country is required for experience"),
    body("experiences.*.state").notEmpty().withMessage("State is required for experience"),
    body("experiences.*.locationType").notEmpty().withMessage("Location type is required for experience"),
    body("experiences.*.isCurrentRole").notEmpty().isBoolean().withMessage("Is current role must be a boolean"),
    body("experiences.*.startDate").notEmpty().isISO8601().withMessage("Start date must be a valid date"),
    body("experiences.*.endDate").optional().isISO8601().withMessage("End date must be a valid date"),
    body("experiences.*.achievement").notEmpty().withMessage("Achievement is required for experience"),
    body("certifications").optional().isArray().withMessage("Certifications must be an array"),
    body("certifications.*.name").notEmpty().withMessage("Certification name is required"),
    body("certifications.*.issuingOrganization").notEmpty().withMessage("Issuing organization is required"),
    body("certifications.*.issueDate").notEmpty().isISO8601().withMessage("Issue date must be a valid date"),
    body("certifications.*.expirationDate").optional().isISO8601().withMessage("Expiration date must be a valid date"),
    body("certifications.*.credentialId").optional().isString().withMessage("Credential ID must be a string"),
    body("certifications.*.credentialUrl").optional().isURL().withMessage("Credential URL must be a valid URL"),
    body("certificationMediaUrls").optional().isArray().withMessage("Certification media URLs must be an array"),
    body("certificationMediaUrls.*.id").notEmpty().withMessage("ID is required for certification media URL"),
    body("certificationMediaUrls.*.url").notEmpty().isURL().withMessage("URL is required for certification media URL"),
    body("educationMediaUrls").optional().isArray().withMessage("Education media URLs must be an array"),
    body("educationMediaUrls.*.id").notEmpty().withMessage("ID is required for education media URL"),
    body("educationMediaUrls.*.url").notEmpty().isURL().withMessage("URL is required for education media URL"),
    body("educationMediaUrls.*.originalName").optional().isString().withMessage("Original name must be a string"),
    body("jobSettings.desiredJobLocationCountry").optional().isArray().withMessage("Desired job location country must be an array"),
    body("jobSettings.desiredJobLocationState").optional().isArray().withMessage("Desired job location state must be an array"),
    body("jobSettings.preferredSalaryRange").optional().isArray().withMessage("Preferred salary range must be an array"),
    body("jobSettings.jobType").optional().isArray().withMessage("Job type must be an array"),
    body("jobSettings.jobType.*").isIn(["Full-Time", "Part-Time", "Contract", "Temporary"]).withMessage("Invalid job type"),
    body("jobSettings.workArrangements").optional().isArray().withMessage("Work arrangements must be an array"),
    body("jobSettings.workArrangements.*").isIn(["On-Site", "Remote", "Hybrid"]).withMessage("Invalid work arrangement"),
    body("jobSettings.availability").optional().isIn(["1 week", "2 weeks", "3 weeks", "1 month", "2 months", "3 months"]).withMessage("Invalid availability"),
    body("jobSettings.languages").optional().isObject().withMessage("Languages must be an object"),
    body("jobSettings.languages.id").optional().isString().withMessage("Language ID must be a string"),
    body("jobSettings.languages.url").optional().isURL().withMessage("Language URL must be a valid URL"),
    body("reference").optional().isString().withMessage("Reference must be a string"),
    body("bio").optional().isString().withMessage("Bio must be a string"),
    body("comment").optional().isArray().withMessage("Comment must be an array"),
    body("comment.*.reason").notEmpty().withMessage("Reason is required for comment"),
    body("comment.*.timestamp").notEmpty().isISO8601().withMessage("Timestamp must be a valid date"),
    body("emailNotification").optional().isBoolean().withMessage("Email notification must be a boolean"),
    body("inAppNotification").optional().isBoolean().withMessage("In-app notification must be a boolean"),
];