// ==========================
// 1. DATA SETUP
// ==========================

const jsonString = `{
  "users": [
    { "id": 1, "name": "Omar", "age": 22, "skills": ["HTML", "CSS"] },
    { "id": 2, "name": "Sara", "age": 19, "skills": ["JS"] },
    { "id": 3, "name": "Ali", "age": 25, "skills": [] }
  ]
}`;

const data = JSON.parse(jsonString);
const { users } = data;

console.log(users);

// ==========================
// 2. FUNCTION (NORMAL)
// ==========================
function getUserMessage(user){
    return `User ${user.name} has ${user.skills.length} skills.`;
}

console.log(getUserMessage(users[0]))

// ==========================
// 3. FUNCTION (ARROW)
// ==========================
const getUserMessageArrow = (user) => `User Id ${user.id} has ${user.age} age.`;

console.log(getUserMessageArrow(users[1]))

// ==========================
// 4. LOOP + DESTRUCTURING
// ==========================
console.log("User List:");

users.forEach(user => {
    const { name, skills } = user;
    console.log(name, skills)
})


// ==========================
// 5. SPREAD OPERATOR (ADD SKILL)
// ==========================
const updatedUsers = users.map(user => {
    return {
        ...user,
        skills: [...user.skills, "React"]
    };

});

console.log("Updated Users:",updatedUsers);


// ==========================
// 6. FIX EMPTY SKILLS
// ==========================
const fixedUsers = users.map(user => {
    return {
        ...user,
        skills: user.skills.length === 0 ? ["No skills listed"] : user.skills

    };
});

console.log("Fixed Users:",fixedUsers);


// ==========================
// 7. PROMISE FUNCTION
// ==========================

function fetchUsers() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const success = true;
            if (success) {
                resolve(users);
            } else {
                reject("Failed to fetch users");
            }
            }, 2000);
    });
}


// ==========================
// 8. THEN (ASYNC STYLE 1)
// ==========================

fetchUsers()
    .then(data => {
        console.log("THEN OUTPUT:", data);
    })
    .catch(error => {
        console.log("Error:", error);
    })

// ==========================
//  9. ASYNC / AWAIT (ASYNC STYLE 2)
// ==========================
async function getData() {
    try {
        const data = await fetchUsers();
        console.log("ASYNC OUTPUT:", data);
    } catch (error) {
        console.log("Error:", error);
    }
}

getData();

// ==========================
// 10. TEST OUTPUTS
// ==========================

