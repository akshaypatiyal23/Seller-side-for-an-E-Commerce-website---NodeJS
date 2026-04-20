export default class UserModel {
    constructor(id, name, email, password) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
    }

    static add(name, email, password) {
        const newUser = new UserModel(users.length + 1, name, email, password);
        users.push(newUser);
    }

    static checkCredentials(email, password) {
        const index = users.findIndex((user) => user["email"] == email);
        if (index != -1) {
            if (users[index].password == password) {
                return true;
            }
            else {
                return false;
            }
        } else {
            return false;
        }

    }
}
let users = [];