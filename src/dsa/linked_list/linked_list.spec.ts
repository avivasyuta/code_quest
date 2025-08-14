import { expect, test, describe } from 'vitest'
import { LinkedList } from './linked_list';

describe('Linked List', () => {
    describe('append', () => {
        test('append single', () => {
            const list = new LinkedList()

            list.append(1)

            expect(list.toString()).toEqual('1')
            expect(list.getSize()).toEqual(1)
        });

        test('append several', () => {
            const list = new LinkedList()

            list.append(1)
            list.append(2)
            list.append(3)

            expect(list.toString()).toEqual('1 -> 2 -> 3')
            expect(list.getSize()).toEqual(3)
        });
    })

    describe('prepend', () => {
        test('prepend single', () => {
            const list = new LinkedList()

            list.prepend(1)

            expect(list.toString()).toEqual('1')
            expect(list.getSize()).toEqual(1)
        });

        test('prepend several', () => {
            const list = new LinkedList()

            list.prepend(1)
            list.prepend(2)
            list.prepend(3)

            expect(list.toString()).toEqual('3 -> 2 -> 1')
            expect(list.getSize()).toEqual(3)
        });
    })

    describe('insertAt', () => {
        test('insert at beginning (index 0) of empty list', () => {
            const list = new LinkedList()

            list.insertAt(0, 1)

            expect(list.toString()).toEqual('1')
            expect(list.getSize()).toEqual(1)
        });

        test('insert at beginning (index 0) of non-empty list', () => {
            const list = new LinkedList()
            list.append(2)
            list.append(3)

            list.insertAt(0, 1)

            expect(list.toString()).toEqual('1 -> 2 -> 3')
            expect(list.getSize()).toEqual(3)
        });

        test('insert at end (index equals size) of non-empty list', () => {
            const list = new LinkedList()
            list.append(1)
            list.append(2)

            list.insertAt(2, 3)

            expect(list.toString()).toEqual('1 -> 2 -> 3')
            expect(list.getSize()).toEqual(3)
        });

        test('insert at middle position', () => {
            const list = new LinkedList()
            list.append(1)
            list.append(3)

            list.insertAt(1, 2)

            expect(list.toString()).toEqual('1 -> 2 -> 3')
            expect(list.getSize()).toEqual(3)
        });

        test('insert at middle position in longer list', () => {
            const list = new LinkedList()
            list.append(1)
            list.append(2)
            list.append(4)
            list.append(5)

            list.insertAt(2, 3)

            expect(list.toString()).toEqual('1 -> 2 -> 3 -> 4 -> 5')
            expect(list.getSize()).toEqual(5)
        });

        test('insert at second position', () => {
            const list = new LinkedList()
            list.append(1)
            list.append(3)
            list.append(4)

            list.insertAt(1, 2)

            expect(list.toString()).toEqual('1 -> 2 -> 3 -> 4')
            expect(list.getSize()).toEqual(4)
        });

        test('insert at second-to-last position', () => {
            const list = new LinkedList()
            list.append(1)
            list.append(2)
            list.append(4)

            list.insertAt(2, 3)

            expect(list.toString()).toEqual('1 -> 2 -> 3 -> 4')
            expect(list.getSize()).toEqual(4)
        });

        test('insert at negative index should do nothing', () => {
            const list = new LinkedList()
            list.append(1)
            list.append(2)

            list.insertAt(-1, 0)

            expect(list.toString()).toEqual('1 -> 2')
            expect(list.getSize()).toEqual(2)
        });

        test('insert at index greater than size should do nothing', () => {
            const list = new LinkedList()
            list.append(1)
            list.append(2)

            list.insertAt(5, 3)

            expect(list.toString()).toEqual('1 -> 2')
            expect(list.getSize()).toEqual(2)
        });

        test('insert at index equal to size should append', () => {
            const list = new LinkedList()
            list.append(1)
            list.append(2)

            list.insertAt(2, 3)

            expect(list.toString()).toEqual('1 -> 2 -> 3')
            expect(list.getSize()).toEqual(3)
        });

        test('insert at index 1 in list with one element', () => {
            const list = new LinkedList()
            list.append(1)

            list.insertAt(1, 2)

            expect(list.toString()).toEqual('1 -> 2')
            expect(list.getSize()).toEqual(2)
        });

        test('insert at index 0 in list with one element', () => {
            const list = new LinkedList()
            list.append(2)

            list.insertAt(0, 1)

            expect(list.toString()).toEqual('1 -> 2')
            expect(list.getSize()).toEqual(2)
        });

        test('multiple insertAt operations', () => {
            const list = new LinkedList()

            list.insertAt(0, 1)  // [1]
            list.insertAt(1, 3)  // [1, 3]
            list.insertAt(1, 2)  // [1, 2, 3]
            list.insertAt(0, 0)  // [0, 1, 2, 3]
            list.insertAt(4, 4)  // [0, 1, 2, 3, 4]

            expect(list.toString()).toEqual('0 -> 1 -> 2 -> 3 -> 4')
            expect(list.getSize()).toEqual(5)
        });

        test('insertAt with string values', () => {
            const list = new LinkedList<string>()

            list.insertAt(0, 'first')
            list.insertAt(1, 'third')
            list.insertAt(1, 'second')

            expect(list.toString()).toEqual('first -> second -> third')
            expect(list.getSize()).toEqual(3)
        });

        test('insertAt with object values', () => {
            const list = new LinkedList<{ id: number, name: string }>()

            list.insertAt(0, {id: 1, name: 'Alice'})
            list.insertAt(1, {id: 3, name: 'Charlie'})
            list.insertAt(1, {id: 2, name: 'Bob'})

            expect(list.getSize()).toEqual(3)
            // Note: toString() might not work well with objects, so we just check size
        });
    })

    describe('deleteAt', () => {
        test('delete at beginning (index 0) of non-empty list', () => {
            const list = new LinkedList()
            list.append(1)
            list.append(2)
            list.append(3)

            list.deleteAt(0)

            expect(list.toString()).toEqual('2 -> 3')
            expect(list.getSize()).toEqual(2)
        });

        test('delete at end (index equals size - 1) of non-empty list', () => {
            const list = new LinkedList()
            list.append(1)
            list.append(2)
            list.append(3)

            list.deleteAt(2)

            expect(list.toString()).toEqual('1 -> 2')
            expect(list.getSize()).toEqual(2)
        });

        test('delete at middle position', () => {
            const list = new LinkedList()
            list.append(1)
            list.append(2)
            list.append(3)
            list.append(4)

            list.deleteAt(1)

            expect(list.toString()).toEqual('1 -> 3 -> 4')
            expect(list.getSize()).toEqual(3)
        });

        test('delete at second position', () => {
            const list = new LinkedList()
            list.append(1)
            list.append(2)
            list.append(3)
            list.append(4)

            list.deleteAt(1)

            expect(list.toString()).toEqual('1 -> 3 -> 4')
            expect(list.getSize()).toEqual(3)
        });

        test('delete at second-to-last position', () => {
            const list = new LinkedList()
            list.append(1)
            list.append(2)
            list.append(3)
            list.append(4)

            list.deleteAt(2)

            expect(list.toString()).toEqual('1 -> 2 -> 4')
            expect(list.getSize()).toEqual(3)
        });

        test('delete single element at index 0', () => {
            const list = new LinkedList()
            list.append(1)

            list.deleteAt(0)

            expect(list.toString()).toEqual('list is empty')
            expect(list.getSize()).toEqual(0)
        });

        test('delete at negative index should do nothing', () => {
            const list = new LinkedList()
            list.append(1)
            list.append(2)
            list.append(3)

            list.deleteAt(-1)

            expect(list.toString()).toEqual('1 -> 2 -> 3')
            expect(list.getSize()).toEqual(3)
        });

        test('delete at index greater than or equal to size should do nothing', () => {
            const list = new LinkedList()
            list.append(1)
            list.append(2)
            list.append(3)

            list.deleteAt(3)

            expect(list.toString()).toEqual('1 -> 2 -> 3')
            expect(list.getSize()).toEqual(3)
        });

        test('delete at index greater than size should do nothing', () => {
            const list = new LinkedList()
            list.append(1)
            list.append(2)
            list.append(3)

            list.deleteAt(5)

            expect(list.toString()).toEqual('1 -> 2 -> 3')
            expect(list.getSize()).toEqual(3)
        });

        test('delete on empty list should do nothing', () => {
            const list = new LinkedList()

            list.deleteAt(0)

            expect(list.toString()).toEqual('list is empty')
            expect(list.getSize()).toEqual(0)
        });

        test('multiple deleteAt operations', () => {
            const list = new LinkedList()
            list.append(0)
            list.append(1)
            list.append(2)
            list.append(3)
            list.append(4)

            list.deleteAt(2)  // Delete 2: [0, 1, 3, 4]
            list.deleteAt(0)  // Delete 0: [1, 3, 4]
            list.deleteAt(2)  // Delete 4: [1, 3]

            expect(list.toString()).toEqual('1 -> 3')
            expect(list.getSize()).toEqual(2)
        });

        test('deleteAt with string values', () => {
            const list = new LinkedList<string>()
            list.append('first')
            list.append('second')
            list.append('third')

            list.deleteAt(1)

            expect(list.toString()).toEqual('first -> third')
            expect(list.getSize()).toEqual(2)
        });

        test('deleteAt all elements sequentially', () => {
            const list = new LinkedList()
            list.append(1)
            list.append(2)
            list.append(3)

            list.deleteAt(0)  // Delete 1: [2, 3]
            expect(list.toString()).toEqual('2 -> 3')
            expect(list.getSize()).toEqual(2)

            list.deleteAt(0)  // Delete 2: [3]
            expect(list.toString()).toEqual('3')
            expect(list.getSize()).toEqual(1)

            list.deleteAt(0)  // Delete 3: []
            expect(list.toString()).toEqual('list is empty')
            expect(list.getSize()).toEqual(0)
        });
    })

	test('get by index', () => {
		const list = new LinkedList()

		list.prepend(1)
		list.prepend(2)
		list.prepend(3)

		const valueAt1 = list.get(1)

		expect(valueAt1).toEqual(2)
	});

		describe('set', () => {
			test('set value at valid index', () => {
				const list = new LinkedList<number>()
				list.append(1)
				list.append(2)
				list.append(3)

				list.set(1, 20)

				expect(list.get(0)).toEqual(1)
				expect(list.get(1)).toEqual(20)
				expect(list.get(2)).toEqual(3)
				expect(list.toString()).toEqual('1 -> 20 -> 3')
			})

			test('set value at head (index 0)', () => {
				const list = new LinkedList<number>()
				list.append(10)
				list.append(20)

				list.set(0, 100)

				expect(list.get(0)).toEqual(100)
				expect(list.get(1)).toEqual(20)
				expect(list.toString()).toEqual('100 -> 20')
			})

			test('set value at tail (last index)', () => {
				const list = new LinkedList<number>()
				list.append(5)
				list.append(6)
				list.append(7)

				list.set(2, 70)

				expect(list.get(2)).toEqual(70)
				expect(list.toString()).toEqual('5 -> 6 -> 70')
			})

			test('set with invalid negative index', () => {
				const list = new LinkedList<number>()
				list.append(1)
				list.append(2)

				list.set(-1, 99)

				expect(list.toString()).toEqual('1 -> 2')
				expect(list.get(0)).toEqual(1)
				expect(list.get(1)).toEqual(2)
			})

			test('set with index >= size', () => {
				const list = new LinkedList<number>()
				list.append(1)
				list.append(2)

				list.set(2, 99)

				expect(list.toString()).toEqual('1 -> 2')
				expect(list.get(0)).toEqual(1)
				expect(list.get(1)).toEqual(2)
			})

			test('set on empty list', () => {
				const list = new LinkedList<number>()

				list.set(0, 1)

				expect(list.toString()).toEqual('list is empty')
				expect(list.getSize()).toEqual(0)
			})
		})
});

