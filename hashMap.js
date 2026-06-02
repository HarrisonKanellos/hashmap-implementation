export class HashMap {
    #loadFactor = 0.75;
    #capacity = 16;
    #map = [];

    constructor() {}
    
    #hash(key) {
        if (typeof key !== "string") {
            throw new TypeError("Key must be of type string");
        }

        let hashCode = 0;
        const primeNumber = 33;

        for (let i = 0; i < key.length; i++) {
            hashCode += primeNumber * hashCode + key.charCodeAt(i);
            
            // Taking modulus fits hash within bucket array and avoids exceeding MAX_SAFE_INTEGER
            hashCode %= this.#capacity;
        }
        return hashCode;
    }

    #expand() {
        const entries = this.entries();
        this.#capacity *= 2;
        this.#map = [];

        for (const entry of entries) {
            this.set(entry[0], entry[1]);
        }
    }

    getCapacity() {
        return this.#capacity;
    }

    set(key, value) {
        const hashCode = this.#hash(key);
        if (hashCode < 0 || hashCode >= this.#capacity) {
            throw new Error("Trying to access an index out of bounds");
        }

        if (this.#map[hashCode] === undefined) {
            this.#map[hashCode] = new BucketList();
        }

        this.#map[hashCode].set(key, value);

        if (this.length() > this.#capacity * this.#loadFactor) {
            this.#expand();
        }
    }

    get(key) {
        const hashCode = this.#hash(key);
        if (hashCode < 0 || hashCode >= this.#capacity) {
            throw new Error("Trying to access an index out of bounds");
        }

        const bucket = this.#map[hashCode];
        if (bucket) {
            return bucket.get(key).value;
        }
        return null;
    }

    has(key) {
        const hashCode = this.#hash(key);
        if (hashCode < 0 || hashCode >= this.#capacity) {
            throw new Error("Trying to access an index out of bounds");
        }

        const bucket = this.#map[hashCode];
        if (bucket) {
            return bucket.has(key);
        }
        return false;
    }

    remove(key) {
        const hashCode = this.#hash(key);
        if (hashCode < 0 || hashCode >= this.#capacity) {
            throw new Error("Trying to access an index out of bounds");
        }

        const bucket = this.#map[hashCode];
        if (bucket) {
            return bucket.remove(key);
        }
        return false;
    }

    length() {
        return this.#map.reduce((total, current) => {
            return total += current.size();
        }, 0);
    }

    clear() {
        this.#map = [];
        this.#capacity = 16;
    }

    keys() {
        const keysArr = [];
        this.#map.forEach((bucket) => {
            bucket.nodes().forEach((node) => {
                keysArr.push(node.key);
            });
        });
        return keysArr;
    }

    values() {
        const valuesArr = [];
        this.#map.forEach((bucket) => {
            bucket.nodes().forEach((node) => {
                valuesArr.push(node.value);
            });
        });
        return valuesArr;
    }

    entries() {
        const entriesArr = [];
        this.#map.forEach((bucket) => {
            bucket.nodes().forEach((node) => {
                entriesArr.push([node.key, node.value]);
            });
        });
        return entriesArr;
    }
}

class BucketList {
    #head = null;

    constructor() {}

    set(key, value) {
        if (this.#head === null) {
            this.#head = new BucketNode(key, value);
        } else {
            let previousNode = null;
            let currentNode = this.#head;
            while (currentNode !== null) {

                // On each iteration through list, checks if node has same key 
                if (currentNode.key === key) {

                    // Overwrite nodes value
                    currentNode.value = value;
                    return;
                }
                previousNode = currentNode;
                currentNode = currentNode.nextNode;
            }

            // Iterated through entire list, thus hashCode not used or different key generated same hashCode
            // Append new node with key/val pair to list
            previousNode.nextNode = new BucketNode(key, value);
        }
    }

    get(key) {
        if (this.#head === null) {
            return null;
        }

        let currentNode = this.#head;
        while (currentNode !== null) {
            if (currentNode.key === key) {
                return currentNode;
            }
            currentNode = currentNode.nextNode;
        }
        return null;
    }

    has(key) {
        if (this.#head === null) {
            return false;
        }

        let currentNode = this.#head;
        while (currentNode !== null) {
            if (currentNode.key === key) {
                return true;
            }
            currentNode = currentNode.nextNode;
        }
        return false;
    }

    hasHeadNode() {
        if (this.#head === null) {
            return false;
        }
        return true;
    }

    remove(key) {
        if (this.#head === null) {
            return false;
        }

        let previousNode = null;
        let currentNode = this.#head;
        while (currentNode !== null) {
            if (currentNode.key === key) {
                if (currentNode === this.#head) {
                    this.#head = null;
                } else {
                    previousNode.nextNode = currentNode.nextNode;
                }
                return true;
            }
            previousNode = currentNode;
            currentNode = currentNode.nextNode;
        }
        return false;
    }

    size() {
        if (this.#head === null) {
            return 0;
        }

        let currentNode = this.#head;
        let count = 0;
        while (currentNode !== null) {
            count++;
            currentNode = currentNode.nextNode;
        }
        return count;
    }

    nodes() {
        const nodesArr = [];
        if (this.#head === null) {
            return nodesArr;
        }

        let currentNode = this.#head;
        while (currentNode !== null) {
            nodesArr.push(currentNode);
            currentNode = currentNode.nextNode;
        }
        return nodesArr;
    }
}

class BucketNode {
    constructor(key, value, nextNode = null) {
        this.key = key;
        this.value = value;
        this.nextNode = nextNode;
    }
}