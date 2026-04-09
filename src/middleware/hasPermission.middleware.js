const hasPermission = (req, res, next) => {
    const userId = req.user.id;
    const { id: creatorId } = req.params;
    console.log({creatorId});
    
  
    if (creatorId !== userId) {
      return res.status(403).json({ message: "Forbidden: You are not the creator of this job" });
    }

    next();
  };
  
  module.exports = { hasPermission };
  