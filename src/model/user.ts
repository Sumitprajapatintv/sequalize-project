import bcrypt from "bcrypt";
module.exports = (sequelize: any, DataTypes: any) => {
    const User = sequelize.define('users', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        firstName: {
            type: DataTypes.STRING,
            get(this: any) {   // ✅ Fix
                const rawValue = this.getDataValue('firstName');
                return rawValue ? rawValue.toUpperCase() : null;
            },
        },
        lastName: {
            type: DataTypes.STRING,
            allowNull: false
        },
        password: {
            type: DataTypes.STRING,
            set(this: any, value: string) {

                const saltRounds = 10;

                // hash the password before saving
                const hashedPassword = bcrypt.hashSync(value, saltRounds);

                this.setDataValue('password', hashedPassword);
            },
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false
        }
    });
    return User;
}