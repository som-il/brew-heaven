
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { db } from "./db.js";

dotenv.config();

const username = process.env.ADMIN_USERNAME;
const password = process.env.ADMIN_PASSWORD;

if (!username || !password || password.length < 12) {
    console.log("Set a username and a password of at least 12 characters.");
    process.exit(1);
}

db.getConnection((error, connection) => {

    if (error) {
        console.error("Connection error:", error.message);
        return;
    }

    console.log("Database connected for admin creation.");

    connection.query(
        "SELECT id FROM admin WHERE username = ?",
        [username],
        (error, results) => {

            if (error) {
                console.error("Select query error:", error.message);
                connection.release();
                return;
            }

            if (results.length > 0) {
                console.log("Admin already exists!");
                connection.release();
                return;
            }

            bcrypt.hash(password, 12, (error, hashedPassword) => {

                if (error) {
                    console.error("Password hashing error:", error.message);
                    connection.release();
                    return;
                }

                connection.query(
                    "INSERT INTO admin (username, pasword_hash) VALUES (?, ?)",
                    [username, hashedPassword],
                    (error, result) => {

                        if (error) {
                            console.error("Insert query error:", error.message);
                        } else {
                            console.log("Admin account created successfully!");
                            console.log("Username:", username);
                        }

                        connection.release();
                    }
                );
            });
        }
    );
});
