import { pool } from './db.js'
import { hash } from 'bcrypt'
import jwt from 'jsonwebtoken'

const initializeTestDb = () => {
    return new Promise((resolve, reject) => {
        
        console.log('Test database is ready')
        resolve()
    })
}

const insertTestUser = (user) => {
    return new Promise((resolve, reject) => {
        hash(user.password, 10, (err, hashedPassword) => {
            if (err) {
                console.error('Error hashing password', err)
                reject(err)
                return
            }
            pool.query('INSERT INTO account (email, password) VALUES ($1, $2)',
                [user.email, hashedPassword],
                (err, result) => {
                    if (err) {
                        console.error('Error inserting test user:', err)
                        reject(err)
                    } else {
                        console.log('Test user inserted successfully')
                        resolve()
                    }
                })
        })
    })
}

const getToken = (email) => {
    return jwt.sign({ email }, process.env.JWT_SECRET_KEY)
}

export { initializeTestDb, insertTestUser, getToken }


