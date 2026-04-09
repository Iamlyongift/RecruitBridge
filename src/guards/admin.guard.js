exports.adminGuard = (req, res, next) => {
    const { user } = req;

    console.log({user});

    if (!user) {
        return res.status(401).json({ message: 'Unauthorized. User not authenticated.' });
    }

    if (user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied. Admins only.' });
    }

    next();
};