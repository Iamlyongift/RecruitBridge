exports.jobSeekerGuard = (req, res, next) => {
    const { user } = req;

    if (!user) {
        return res.status(401).json({ message: 'Unauthorized. User not authenticated.' });
    }

    if (user.role !== 'jobSeeker') {
        return res.status(403).json({ message: 'Access denied. Job seekers only.' });
    }

    next();
};