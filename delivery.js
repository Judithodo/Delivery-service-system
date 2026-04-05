// create class
class Delivery{
    // create static property
    static totalDeliveries = 0;
    // construct class
    constructor(receiverName , address, noOfPackages){
        this.receiverName = receiverName;
        this.address = address;
        this.noOfPackages = noOfPackages;
        Delivery.totalDeliveries++;
    }
    // method to know the number of packages left
        deliveryInfo(){
            // flow control
            if(this.noOfPackages > 0){
                this.noOfPackages--;
                console.log(`Package delivered to ${this.receiverName}, Address: ${this.address}, Packages left: ${this.noOfPackages}`);
            }else{
                console.log(`No packages left to deliver to ${this.receiverName}`);
            }
           
        }
         // To get package info
            getInfo(){
                return `Receiver Name: ${this.receiverName}, Address: ${this.address}, Packages Left: ${this.noOfPackages}`;
            }
            static getTotalDeliveries(){
                return Delivery.totalDeliveries;
            }
}

// instatiate to an object
const delivery1 = new Delivery("James", "123 Main St", 5);
const delivery2 = new Delivery("Stella", "456 Elm St", 3);
const delivery3 = new Delivery("Alex", "789 Oak St", 2);




console.log(delivery1.getInfo());
console.log(delivery2.getInfo());
console.log(delivery3.getInfo());   

console.log("--------------------")
console.log("--------------------")
console.log("--------------------")


delivery1.deliveryInfo();
delivery2.deliveryInfo();
delivery3.deliveryInfo();

console.log("--------------------")
console.log("--------------------")
console.log("--------------------")




console.log("--------------------")     


// create class
class  user{
    constructor(userName, phoneNumber, preferredDeliveryTime){
        this.userName = userName;
        this.phoneNumber = phoneNumber;
        this.preferredDeliveryTime = preferredDeliveryTime;
    }

    // method to know the delivery information
    deliveryTimeInfo(){
        console.log(`User Name: ${this.userName}, Phone Number: ${this.phoneNumber}, Preferred Delivery Time: ${this.preferredDeliveryTime}`);
    }

    // to get user information
    getUserInfo(){
        return `User Name: ${this.userName}, Phone Number: ${this.phoneNumber}, Preferred Delivery Time: ${this.preferredDeliveryTime}`;
    }
}

// Instantiate user objects
const user1 = new user("Judith", "08147132414", "Afternoon");
const user2 = new user("Amaka", "09024496000", "Morning");
const user3 = new user("Chinedu", "08156738390", "Mid-night");


// to execute the methods
user1.deliveryTimeInfo();
user2.deliveryTimeInfo();
user3.deliveryTimeInfo();

console.log("---------------")
console.log("---------------")
console.log("---------------")

// to execute the getInfo method
console.log(user1.getUserInfo());
console.log(user2.getUserInfo());
console.log(user3.getUserInfo());

