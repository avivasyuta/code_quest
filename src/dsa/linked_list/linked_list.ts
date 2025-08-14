export class Node<T> {
    value: T
    next: Node<T> | null = null

    constructor(value: T) {
        this.value = value
    }
}

export class LinkedList<T> {
    private head: Node<T> | null = null
    private size: number = 0

    private getNode(index: number): Node<T> | null {
        if (!this.head || index < 0 || index >= this.size) {
            return null;
        }

        let node: Node<T> | null = this.head;
        for(let i = 0; i < index; i++) {
            if (!node) {
                return null;
            }
            node = node.next;
        }

        return node;
    }

    insertAt(index: number, value: T): void {
        if (index < 0 || index > this.size) {
            return;
        }

        if (index === 0) {
            return this.prepend(value);
        }

        if (index === this.size) {
            return this.append(value);
        }

        const prevNode = this.getNode(index - 1);
        if (!prevNode) {
            return;
        }

        const newNode = new Node(value);
        newNode.next = prevNode.next;
        prevNode.next = newNode;
        this.size++;
    }

    append(value: T): void {
        const node = new Node(value);

        if (!this.head) {
            this.head = node;
            this.size++;
            return;
        }

        let current = this.head;
        while (current.next) {
            current = current.next;
        }

        current.next = node;
        this.size++;
    }

    prepend(value: T): void {
        const node = new Node(value);

        node.next = this.head;
        this.head = node;
        this.size++;
    }

	get(index: number): T | null {
		const node = this.getNode(index);
		return node ? node.value : null;
	}

    set(index: number, value: T): void {
        const node = this.getNode(index);
        if (!node) {
            return;
        }
        node.value = value;
    }

    deleteAt(index: number): void {
        if (!this.head || index < 0 || index >= this.size) {
            return;
        }

        if (index === 0) {
            this.head = this.head.next;
            this.size--;
            return;
        }

        const prevNode = this.getNode(index - 1);
        if (!prevNode || !prevNode.next) {
            return;
        }

        prevNode.next = prevNode.next.next;
        this.size--;
    }

    getSize(): number {
        return this.size;
    }

    toString(): string {
        if (!this.head) {
            return 'list is empty';
        }

        const values = [];
        let current: Node<T> | null = this.head;
        while (current) {
            values.push(current.value);
            current = current.next;
        }

        return values.join(' -> ');
    }
}