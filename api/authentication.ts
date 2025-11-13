import api from "./axios";
export interface SignUp {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email: string;
  password: string;
}

export const signUp = async (data: SignUp) => {
  const response = await api.post("/auth/signup", data);
  return response.data;
};


export interface SignIn {
  email: string;
  password : string;
}

export const signIn = async (data : SignIn) =>{
  const response = await api.post("/auth/signin", data);
  return response.data
}
