import { Request, Response } from "express";
import { db } from "../model/index";
import { Sequelize } from "sequelize";
function ensureUserModel(res: Response) {
    if (!db.User) {
        res
            .status(500)
            .json({ message: "DB not initialized. Call connectToDatabase() on startup." });
        return false;
    }
    return true;
}

const createUser = async (req: Request, res: Response) => {
    const { firstName, lastName, email,password } = req.body;

    try {
        if (!ensureUserModel(res)) return;

        const user = await db.User.create({ firstName, lastName, email ,password});
        return res.status(201).json({ message: "User created successfully", user });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

const bulkCreate = async (req: Request, res: Response) => {
    const data= req?.body;

    try {
        // if (!ensureUserModel(res)) return;

        const user = await db.User.bulkCreate(data);
        console.log(user)
        return res.status(201).json({ message: "User created successfully", user });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};


const getUsers = async (req: Request, res: Response) => {
    try {
        if (!ensureUserModel(res)) return;
        const users = await db.User.findAll({
            where:{
                id:2,
                firstName:'Sumit'
            }
        });
        return res.status(200).json({ users });
    } catch (error:any) {
        console.log(error);
        return res.status(500).json({ message: error.message} as any);
    }
};

const updateUser = async (req: Request, res: Response) => {
    try {
        if (!ensureUserModel(res)) return;

        const { id, firstName, lastName, email } = req.body;
        if (id === undefined || id === null) {
            return res.status(400).json({ message: "id is required" });
        }

        const updateData: Record<string, unknown> = {};
        if (firstName !== undefined) updateData.firstName = firstName;
        if (lastName !== undefined) updateData.lastName = lastName;
        if (email !== undefined) updateData.email = email;

        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({ message: "Nothing to update" });
        }

        const [updatedCount] = await db.User.update(updateData, { where: { id } });
        if (!updatedCount) {
            return res.status(404).json({ message: "User not found" });
        }

        const user = await db.User.findByPk(id);
        return res.status(200).json({ message: "User updated successfully", user });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

const deleteUser = async (req: Request, res: Response) => {
    try {
        if (!ensureUserModel(res)) return;

        const { id } = req.body;
        if (id === undefined || id === null) {
            return res.status(400).json({ message: "id is required" });
        }

        const deletedCount = await db.User.destroy({ where: { id } });
        if (!deletedCount) {
            return res.status(404).json({ message: "User not found" });
        }

        return res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export { createUser, getUsers ,updateUser,deleteUser,bulkCreate};