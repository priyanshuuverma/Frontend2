import { myAxios } from "./Helper";

export const SignUpServices = (user) => {
    return myAxios
    .post("/auth/CreateAccount", user)
    .then((response) => response.data)
    .catch((error) => {
        console.log(error);
    })
}

export const loginServices = (user) => {
    return myAxios
    .post("/auth/login", user)
    .then((response) => response.data)
    .catch((error) =>{
        console.log(error);
    })
}