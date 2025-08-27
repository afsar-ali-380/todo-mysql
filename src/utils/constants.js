const initialUsers = [
    {
        username: "admin",
        email: "admin@gamil.com",
        password: "admin123",
        fullname: "Admin",
        avatar: null,
        refresh_token: null,
        access_token: null,
        user_type: "admin",
        is_active: true,
        created_at: new Date(),
        updated_at: new Date()
    },
    {
        username: "user",
        email: "user@gmail.com",
        password: "user123",
        fullname: "User",
        avatar: null,
        refresh_token: null,
        access_token: null,
        user_type: "user",
        is_active: true,
        created_at: new Date(),
        updated_at: new Date()
    }
];

module.exports = {
    initialUsers
};
