const User = require('../models/user.model');

// Add a new profile
exports.addProfile = async (profileData) => {
    const profile = new User(profileData);
    return await profile.save();
};

// Get profile by user ID
exports.getProfile = async (userId) => {
    return await User.findById(userId).select("-password");
};

// Get all profiles
exports.getAllProfiles = async () => {
    return await User.find().select("-password");
};

// Update profile
exports.updateProfile = async (userId, updateData) => {
    return await User.findByIdAndUpdate(userId, updateData, { new: true, runValidators: true });
};

// Delete profile
exports.deleteProfile = async (userId) => {
    return await User.findByIdAndDelete(userId);
};

// Calculate profile completion percentage
exports.calculateProfileCompletion = async (userId) => {
    try {
        const user = await User.findById(userId);
        if (!user) {
            throw new Error("User not found");
        }

        const fieldsToCheck = [
            'profilePhoto',
            'careerSummary',
            'skills',
            'education',
            'experiences',
            'certifications',
            // 'certificationMediaUrls',
            // 'educationMediaUrls',
            'jobTitle',
            'jobSettings',
            // 'resume',
            'linkedinUrl',
            'phoneNumber',
            'address',
            'reference',
            'firstName',
            'lastName',
            'name',
            'email',
            // 'availableForWork',
            'experience',
        ];

        let completedFields = 0;

        fieldsToCheck.forEach((field) => {
            if (Array.isArray(user[field])) {
                if (user[field].length > 0) completedFields++;
            } else if (user[field]) {
                completedFields++;
            }
        });

        const rawPercentage = (completedFields / fieldsToCheck.length) * 100;
        const completionPercentage = Math.round(rawPercentage / 5) * 5;

        return { userId: user._id, completionPercentage };
    } catch (error) {
        console.error("Error calculating profile completion:", error);
        throw error;
    }
};

// Search users based on query parameters
exports.searchUsers = async (query) => {
    const { page = 1, limit = 10, isexact = false, ...params } = query;

    try {
        // Construct the filter dynamically based on query parameters
        const filter = {};

        for (const [key, value] of Object.entries(params)) {
            const keys = key.split('.');

            if (keys.length > 1) {
                // Handle deeply nested fields (dot notation)

                // Check if the nested key corresponds to an array field
                const isArrayField = User.schema.paths[keys[0]] && Array.isArray(User.schema.paths[keys[0]].instance);

                if (isArrayField) {
                    // For array fields, use $elemMatch for deep matching
                    filter[keys[0]] = {
                        $elemMatch: {
                            [keys[1]]: isexact === 'true' ? value : new RegExp(value, 'i')
                        }
                    };
                } else {
                    // For non-array fields, handle as normal
                    filter[key] = isexact === 'true' ? value : new RegExp(value, 'i');
                }
            } else if (Array.isArray(value)) {
                filter[key] = { $in: value };
            } else if (typeof value === 'string' && value.includes(',')) {
                filter[key] = { $in: value.split(',') };
            } else if (key === 'searchTerm') {
                if (value.trim() === '') {
                    throw new Error("Search term cannot be empty.");
                }
                const regex = new RegExp(value, 'i');
                const textFields = Object.keys(User.schema.paths).filter(
                    (field) =>
                        User.schema.paths[field].instance === 'String' &&
                        !['_id', 'password'].includes(field)
                );

                filter.$or = textFields.map((field) => ({
                    [field]: isexact === 'true' ? value : regex,  // Handle isexact for searchTerm
                }));
            } else if (key === 'skills' || key === 'languages') {
                filter[key] = { $in: Array.isArray(value) ? value : [value] };
            } else if (key === 'education' || key === 'experiences' || key === 'certifications') {
                filter[key] = {
                    $elemMatch: {
                        $in: Array.isArray(value) ? value : [value]
                    }
                };
            } else {
                const regexSafeValue = value.replace(/[.*+?^=!:${}()|\[\]\/\\]/g, "\\$&");

                filter[key] = isexact === 'true' ? value : new RegExp(regexSafeValue, 'i');
            }
        }

        // Get the total number of documents to handle pagination
        const count = await User.countDocuments(filter).exec();
        const totalPages = Math.ceil(count / limit);

        // Get the paginated users list
        const users = await User.find(filter)
            .skip((page - 1) * limit)
            .limit(Number(limit))
            .select('-password') // Exclude password field from response
            .sort({ createdAt: -1 })
            .exec();

        return { users, count, totalPages };
    } catch (error) {
        throw new Error('Error searching users: ' + error.message);
    }
};

