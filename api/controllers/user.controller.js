import User from "../models/User.model.js";
import { errorhandler } from "../utils/error.js";

export const test = (req, res) => {
    res.json({
        message: "User route is working!"
    });
};

export const updateUser = async (req, res, next) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            {
                $set: {
                    avatar: req.body.avatar,
                },
            },
            { new: true }
        );

        const { password, ...rest } = updatedUser._doc;
        res.status(200).json(rest);
    } catch (error) {
        next(error);
    }
};