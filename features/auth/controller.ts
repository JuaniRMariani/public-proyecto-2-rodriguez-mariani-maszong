import { AuthenticationError } from "@/lib/errors";
import { credentialsSchema } from "./schema";
import { validateCredentials } from "./service";



export async function authorizeController(credentials: any){
    const parsedCredentials = credentialsSchema.safeParse(credentials);
    if(!parsedCredentials.succes){
        throw new AuthenticationError(parsedCredentials.errors.error[0],400);
    }
    const {username, password} = parsedCredentials.data;

    try{
        return await validateCredentials(username, password);
    }catch(error: any){
        throw new AuthenticationError(error,400);
    }
} 