const bahkAccount = {
    ownerName:"polina",
    accountNumber:"1321131",
    balance:1000,
    deposit(newMany){
        this.balance += newMany
        console.log(`was rafunok bobolnelo na ${newMany} was balance: ${this.balance}`);
        


    },

    withdraw(minusMany){
        this.balance -= minusMany
        console.log(`was rafunok minus na ${minusMany} was balance: ${this.balance}`);
    },

}



const result = confirm("hqeqwe")
if (result) {
    const emaunt = prompt("waaqwa")
    bahkAccount.deposit(emaunt)
    
}else {
    const emaunt = prompt("adadadad")
}
console.log(result);



