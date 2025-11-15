class LinkedList {
  head: Node | null;
  constructor() {
    this.head = null;
  }

  push(data: Number) {
    this.head = new Node(data, this.head);
  }

  pop(): Number | null {
    if (this.head == null) {
      return null;
    }

    const data = this.head.data;

    this.head = this.head.next;

    return data;
  }

  toString() {
    let myString = "";

    myString += "[";

    // add list items
    let currentItem = this.head;

    while (currentItem != null) {
      myString += currentItem.data.toString();
      currentItem = currentItem.next;
      if (currentItem != null) {
        myString += ", ";
      }
    }

    myString += "]";

    return myString;
  }
}

class Node {
  data: Number;
  next: Node | null;
  constructor(data: Number, next: Node | null = null) {
    this.data = data;
    this.next = next;
  }
}

const myList = new LinkedList(); // calls .constructor()

console.log(`list before = ${myList}`);

// myList.push(1);
// myList.push(2);
// myList.push(3);

for (let i = 0; i < 10; i++) {
  myList.push(i);
}

console.log(`list after push = ${myList}`);

console.log(`popped item = ${myList.pop()}`);
console.log(`popped item = ${myList.pop()}`);
console.log(`popped item = ${myList.pop()}`);

console.log(`list after pop = ${myList}`);
