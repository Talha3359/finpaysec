const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');
const path = require('path');

let db = null;

function getDatabase() {
    if (!db) {
        const dbPath = path.join(process.cwd(), 'finpaysec.db');
        db = new Database(dbPath);

        // Create users table
        db.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        company_name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

        // Create admin users table
        db.exec(`
      CREATE TABLE IF NOT EXISTS admin_users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

        // Create payments table
        db.exec(`
      CREATE TABLE IF NOT EXISTS payments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_email TEXT,
        plan_name TEXT NOT NULL,
        amount REAL NOT NULL,
        stripe_session_id TEXT UNIQUE,
        status TEXT DEFAULT 'pending',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

        // Create default admin user if not exists
        const adminEmail = 'admin@finpaysec.com';
        const adminPassword = '@Abc123456';
        const hashedAdminPassword = bcrypt.hashSync(adminPassword, 12);
        
        try {
            const stmt = db.prepare('INSERT OR IGNORE INTO admin_users (email, password) VALUES (?, ?)');
            stmt.run(adminEmail, hashedAdminPassword);
        } catch (error) {
            console.error('Error creating admin user:', error);
        }
    }

    return db;
}

function createUser(companyName, email, password) {
    const db = getDatabase();
    const hashedPassword = bcrypt.hashSync(password, 12);
    const stmt = db.prepare('INSERT INTO users (company_name, email, password) VALUES (?, ?, ?)');

    try {
        const result = stmt.run(companyName, email, hashedPassword);
        return { success: true, userId: result.lastInsertRowid };
    } catch (error) {
        if (error.message.includes('UNIQUE constraint failed')) {
            return { success: false, error: 'An account with this email already exists' };
        }
        return { success: false, error: 'Failed to create user' };
    }
}

function getUserByEmail(email) {
    const db = getDatabase();
    const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
    return stmt.get(email);
}

function verifyUser(email, password) {
    const user = getUserByEmail(email);

    if (!user) {
        // Use constant-time response to prevent user enumeration
        bcrypt.compareSync('dummy', '$2a$12$dummyhashfortimingprotection000000000000000000000000');
        return { success: false, error: 'Invalid email or password' };
    }

    const isValid = bcrypt.compareSync(password, user.password);

    if (isValid) {
        return {
            success: true,
            user: {
                id: user.id,
                companyName: user.company_name,
                email: user.email
            }
        };
    }

    return { success: false, error: 'Invalid email or password' };
}

function verifyAdmin(email, password) {
    const db = getDatabase();
    const stmt = db.prepare('SELECT * FROM admin_users WHERE email = ?');
    const admin = stmt.get(email);

    if (!admin) {
        bcrypt.compareSync('dummy', '$2a$12$dummyhashfortimingprotection000000000000000000000000');
        return { success: false, error: 'Invalid email or password' };
    }

    const isValid = bcrypt.compareSync(password, admin.password);

    if (isValid) {
        return {
            success: true,
            admin: {
                id: admin.id,
                email: admin.email
            }
        };
    }

    return { success: false, error: 'Invalid email or password' };
}

function getAllUsers() {
    const db = getDatabase();
    const stmt = db.prepare('SELECT id, company_name, email, created_at FROM users ORDER BY created_at DESC');
    return stmt.all();
}

function getAllPayments() {
    const db = getDatabase();
    const stmt = db.prepare('SELECT * FROM payments ORDER BY created_at DESC');
    return stmt.all();
}

function createPayment(userEmail, planName, amount, stripeSessionId) {
    const db = getDatabase();
    const stmt = db.prepare('INSERT INTO payments (user_email, plan_name, amount, stripe_session_id, status) VALUES (?, ?, ?, ?, ?)');
    
    try {
        const result = stmt.run(userEmail, planName, amount, stripeSessionId, 'completed');
        return { success: true, paymentId: result.lastInsertRowid };
    } catch (error) {
        return { success: false, error: 'Failed to create payment record' };
    }
}

module.exports = {
    getDatabase,
    createUser,
    getUserByEmail,
    verifyUser,
    verifyAdmin,
    getAllUsers,
    getAllPayments,
    createPayment,
};
