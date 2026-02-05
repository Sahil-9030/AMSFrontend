export class User {
    userId: number;
    username: string;
    password: string;
    role: string;
    user_category: string;
    phone: number;
    email: string;
    address1: string;
    address2: string;
    city: string;
    state: string;
    country: string;
    zip_code: number;
    dob:string;

    constructor(userId: number, 
        username: string, 
        password: string,
        role: string,
        user_category: string,
        phone: number,
        email: string,
        address1: string,
        address2: string,
        city: string,
        state: string,
        country: string,
        zip_code: number,
        dob:string){
            this.userId=userId;
            this.username=username;
            this.password=password;
            this.role=role;
            this.user_category=user_category;
            this.phone=phone;
            this.email=email;
            this.address1=address1;
            this.address2=address2;
            this.city=city;
            this.state=state;
            this.country=country;
            this.zip_code=zip_code;
            this.dob=dob;
        }
}