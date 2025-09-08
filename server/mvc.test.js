import { expect } from "chai"
import { initializeTestDb, insertTestUser, getToken } from './helper/test.js'

describe("Testing MVC Implementation", () => {
    let token = null
    const testUser = { email: "mvc@test.com", password: "password123" }
    
    before(async () => {
        await initializeTestDb()
        await insertTestUser(testUser)
        token = getToken(testUser.email)
    })

    describe("Task Controller Tests", () => {
        it("should get all tasks using MVC structure", async () => {
            const response = await fetch("http://localhost:3001/")
            const data = await response.json()
            expect(response.status).to.equal(200)
            expect(data).to.be.an("array")
            // Verify the structure matches what's expected from the model
            data.forEach(task => {
                expect(task).to.include.all.keys(["id", "description"])
            })
        })

        it("should create a task using MVC structure", async () => {
            const newTask = { description: "MVC Test Task" }
            
            const response = await fetch("http://localhost:3001/create", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": token
                },
                body: JSON.stringify({ task: newTask })
            })
            
            const data = await response.json()
            expect(response.status).to.equal(201)
            expect(data).to.include.all.keys(['id', 'description'])
            expect(data.description).to.equal(newTask.description)
        })

        it("should return ApiError for invalid task creation", async () => {
            const response = await fetch("http://localhost:3001/create", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": token
                },
                body: JSON.stringify({ task: { description: "" } })
            })
            
            const data = await response.json()
            expect(response.status).to.equal(400)
            expect(data.error).to.have.property('message')
            expect(data.error.message).to.equal("Task description is required")
        })

        it("should delete a task using MVC structure", async () => {
            // First create a task
            const newTask = { description: "Task to delete with MVC" }
            
            const createResponse = await fetch("http://localhost:3001/create", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": token
                },
                body: JSON.stringify({ task: newTask })
            })
            
            const createdTask = await createResponse.json()
            
            // Now delete it
            const deleteResponse = await fetch(`http://localhost:3001/delete/${createdTask.id}`, {
                method: "DELETE",
                headers: {
                    "Authorization": token
                }
            })
            
            expect(deleteResponse.status).to.equal(200)
        })
    })

    describe("ApiError Class Tests", () => {
        it("should return proper ApiError structure", async () => {
            const response = await fetch("http://localhost:3001/create", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": token
                },
                body: JSON.stringify({}) // Missing task object
            })
            
            const data = await response.json()
            expect(response.status).to.equal(400)
            expect(data.error).to.have.property('message')
            expect(data.error).to.have.property('status')
            expect(data.error.status).to.equal(400)
        })
    })
})