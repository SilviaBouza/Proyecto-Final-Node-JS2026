import {db} from "../config/firebase.js";

const userCollection=collection(db,"users")

export const create =(email, password)=> {
    const userRef = addDoc (userCollection, {email, password});
    return {id: userRef.id,email};
};
