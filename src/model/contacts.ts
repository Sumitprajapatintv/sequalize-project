module.exports = (sequelize: any, DataTypes: any) => {
    const Contact = sequelize.define('contacts', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        address: {
            type: DataTypes.STRING,
            allowNull: false
        },
    });
    return Contact;
}