class Animal {
    constructor(name, age) {
        this.name = name
        this.age = age
    }

    makeSound() {
        return ''
    }
}

class Cat extends Animal {
    constructor(name, age) {
        super(name, age)
    }

    makeSound() {
        return 'Мяу'
    }
}
    
class Dog extends Animal {
    constructor(name, age) {
        super(name, age)
    }

    makeSound() {
        return 'Гав'
    }
}

class Parrot extends Animal {
    constructor(name, age) {
        super(name, age)
    }

    makeSound() {
        return 'Привіт!'
    }
}

class Zoo {
    animals = []

    addAnimal(animal) {
        if(animal instanceof Animal) {
            this.animals.push(animal)
        }
        else {
            console.log('Це не тварина!')
        }
    }

    makeAllSounds() {
        return this.animals.map(animal => animal.makeSound())
    }

    feedAnimals() {
        return this.animals.map(animal => {
            if (animal instanceof Cat)
                return `${animal.name}: Кіт їсть рибу`
            if (animal instanceof Dog)
                return `${animal.name}: Собака їсть м'ясо`
            if (animal instanceof Parrot)
                return `${animal.name}: Папуга їсть зерно`
        })
    }

    transferAnimal(animal, otherZoo) {
        const index = this.animals.indexOf(animal)
        if (index !== -1) {
            this.animals.splice(index, 1)      
            otherZoo.addAnimal(animal)        
            return `${animal.name} переміщено до іншого зоопарку`
        } else {
            return `${animal.name} не знайдено в цьому зоопарку`
        }
    }

    toJSON() {
        return JSON.stringify(
            this.animals.map(animal => ({
                type: animal.constructor.name,
                name: animal.name,
                age: animal.age
            }))
        )
    }

    static fromJSON(jsonData) {
        const data = JSON.parse(jsonData)
        const zoo = new Zoo()
        data.forEach(item => {
            let animal
            switch (item.type) {
                case 'Dog':
                    animal = new Dog(item.name, item.age)
                    break
                case 'Cat':
                    animal = new Cat(item.name, item.age)
                    break
                case 'Parrot':
                    animal = new Parrot(item.name, item.age)
                    break
                default:
                    throw new Error(`Невідомий тип тварини: ${item.type}`)
            }
            zoo.addAnimal(animal)
        })
        return zoo
    }
}

class ZooKeeper {
    constructor(name, allowedTypes) {
        this.name = name
        this.allowedTypes = allowedTypes
    }

    feedAnimal(animal) {
        if (this.allowedTypes.some(type => animal instanceof type)) {
            return `Наглядач ${this.name} годує ${animal.name}`
        }
        else {
            return `Ця тварина йому не доступна`
        }
    }
}


const zoo1 = new Zoo()
const zoo2 = new Zoo()
const zoo3 = new Zoo()

const cat1 = new Cat('Барсик', 3)
const cat2 = new Cat('Мурка', 2)
const cat3 = new Cat('Васька', 4)
const dog1 = new Dog('Шарик', 5)
const dog2 = new Dog('Бобік', 6)
const dog3 = new Dog('Тузик', 1)
const parrot1 = new Parrot('Кеша', 1)
const parrot2 = new Parrot('Жако', 2)
const parrot3 = new Parrot('Ара', 3)

zoo1.addAnimal(cat1)
zoo1.addAnimal(cat2)
zoo1.addAnimal(dog2)
zoo1.addAnimal(parrot3)

zoo2.addAnimal(cat3)
zoo2.addAnimal(dog3)
zoo2.addAnimal(parrot1)

zoo3.addAnimal(dog1)
zoo3.addAnimal(parrot2)

cat1.makeSound()


console.log(zoo1.makeAllSounds()) 

console.log(zoo2.feedAnimals()) 

console.log(zoo1.transferAnimal(dog2, zoo3))
console.log(zoo2.transferAnimal(dog3, zoo1))

const zooKeeper1 = new ZooKeeper('Іван', [Cat, Dog])
const zooKeeper2 = new ZooKeeper('Петро', [Parrot])

console.log(zooKeeper1.feedAnimal(cat1)) 
console.log(zooKeeper1.feedAnimal(parrot1)) 
console.log(zooKeeper2.feedAnimal(parrot2)) 
console.log(zooKeeper2.feedAnimal(dog1))

const zooJSON = zoo1.toJSON()
console.log(zooJSON)

const newZoo = Zoo.fromJSON(zooJSON)
console.log(newZoo.makeAllSounds())
console.log(newZoo.feedAnimals())