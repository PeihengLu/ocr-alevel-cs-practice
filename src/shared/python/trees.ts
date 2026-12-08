/**
 * Exercises for the Trees and binary search trees chapter,
 * including pre-order, in-order, post-order, and breadth-first traversal.
 */

import type { PythonExercise } from './linkedList.ts'

const NODE = `class Node:
    def __init__(self, data: int | str) -> None:
        self.data = data
        self.left = None
        self.right = None
`

const BINARY_TREE = `${NODE}
class BinaryTree:
    def __init__(self, root: Node | None = None) -> None:
        self.root = root
`

const BST_CLASS = `${NODE}
class BST:
    def __init__(self, root: Node | None = None) -> None:
        self.root = root
`

const SAMPLE_DIAGRAM = `
\`\`\`
      A
     / \\
    B   C
   / \\   \\
  D   E   F
\`\`\`
`

const SAMPLE = `
def __sample():
    #       A
    #      / \\
    #     B   C
    #    / \\   \\
    #   D   E   F
    root = Node("A")
    root.left = Node("B")
    root.right = Node("C")
    root.left.left = Node("D")
    root.left.right = Node("E")
    root.right.right = Node("F")
    return BinaryTree(root)
`

export const TREE_EXERCISES: PythonExercise[] = [
  {
    id: 'tr-node',
    title: '1. The Node class',
    prompt: `A binary-tree node stores a value and two child links.

Finish __init__ so Node(5) has:
- data — 5
- left — None
- right — None

None means that child is missing.`,
    starterCode: `class Node:
    def __init__(self, data: int | str) -> None:
        # self.data = ...
        # self.left = ...
        # self.right = ...
        pass
`,
    tests: `
def __t_fields():
    n = Node(5)
    assert n.data == 5
    assert n.left is None and n.right is None

__check("stores data with empty children", __t_fields)

def __t_separate():
    a = Node("A")
    b = Node("B")
    assert a.data == "A" and b.data == "B"

__check("each node keeps its own data", __t_separate)
`
  },
  {
    id: 'tr-build',
    title: '2. Build a binary tree',
    prompt: `A BinaryTree object holds a reference to its root node (self.root).

build_tree() returns a BinaryTree with this shape:

\`\`\`
      A
     / \\
    B   C
   / \\
  D   E
\`\`\`

Create five Node objects, link left and right yourself, and return BinaryTree(root).
The Node and BinaryTree classes are already written.`,
    starterCode: `${BINARY_TREE}
def build_tree() -> BinaryTree:
    # root = Node("A")
    # ...
    # return BinaryTree(root)
    pass
`,
    tests: `
def __t_shape():
    tree = build_tree()
    assert isinstance(tree, BinaryTree), "return a BinaryTree object"
    root = tree.root
    assert root is not None and root.data == "A"
    assert root.left.data == "B" and root.right.data == "C"
    assert root.left.left.data == "D" and root.left.right.data == "E"
    assert root.right.left is None and root.right.right is None
    assert root.left.left.left is None and root.left.left.right is None

__check("builds BinaryTree with A, left subtree B(D,E) and right child C", __t_shape)
`
  },
  {
    id: 'tr-preorder',
    title: '3. Pre-order traversal',
    prompt: `pre_order() returns a list of values in pre-order: node, left subtree, right subtree.

Start from self.root. A recursive helper works well:
- If node is None, return [].
- Otherwise return [node.data] + visit(node.left) + visit(node.right).

On this tree the order is A, B, D, E, C, F:
${SAMPLE_DIAGRAM}`,
    starterCode: `${BINARY_TREE}
    def pre_order(self) -> list[int | str]:
        pass
`,
    tests: `${SAMPLE}
def __t_empty():
    assert BinaryTree().pre_order() == []

__check("empty tree returns []", __t_empty)

def __t_order():
    assert __sample().pre_order() == ["A", "B", "D", "E", "C", "F"]

__check("visits node before both subtrees", __t_order)
`
  },
  {
    id: 'tr-inorder',
    title: '4. In-order traversal',
    prompt: `in_order() returns values as left subtree, node, right subtree, starting from self.root.

If self.root is None, return [].
On the same sample tree the order is D, B, E, A, C, F.
${SAMPLE_DIAGRAM}
On a binary search tree, in-order visits keys from smallest to largest.`,
    starterCode: `${BINARY_TREE}
    def in_order(self) -> list[int | str]:
        pass
`,
    tests: `${SAMPLE}
def __t_empty():
    assert BinaryTree().in_order() == []

__check("empty tree returns []", __t_empty)

def __t_order():
    assert __sample().in_order() == ["D", "B", "E", "A", "C", "F"]

__check("visits node between the subtrees", __t_order)

def __t_bst():
    root = Node(8)
    root.left = Node(3)
    root.right = Node(10)
    root.left.left = Node(1)
    root.left.right = Node(6)
    assert BinaryTree(root).in_order() == [1, 3, 6, 8, 10]

__check("in-order of a BST is sorted", __t_bst)
`
  },
  {
    id: 'tr-postorder',
    title: '5. Post-order traversal',
    prompt: `post_order() returns values as left subtree, right subtree, node, starting from self.root.

If self.root is None, return [].
On the sample tree the order is D, E, B, F, C, A.
${SAMPLE_DIAGRAM}
OCR names post-order as the depth-first tree traversal to apply: children are finished before the node itself.`,
    starterCode: `${BINARY_TREE}
    def post_order(self) -> list[int | str]:
        pass
`,
    tests: `${SAMPLE}
def __t_empty():
    assert BinaryTree().post_order() == []

__check("empty tree returns []", __t_empty)

def __t_order():
    assert __sample().post_order() == ["D", "E", "B", "F", "C", "A"]

__check("visits node after both subtrees", __t_order)
`
  },
  {
    id: 'tr-bfs',
    title: '6. Breadth-first traversal',
    prompt: `breadth_first() visits level by level from self.root and returns the values in that order.

Use a list as a queue: append to enqueue, pop(0) to dequeue.
1. If self.root is None, return [].
2. Start with self.root in the queue.
3. While the queue is not empty, dequeue a node, record its data, then enqueue left and right children if they exist.

On the sample tree the order is A, B, C, D, E, F.
${SAMPLE_DIAGRAM}`,
    starterCode: `${BINARY_TREE}
    def breadth_first(self) -> list[int | str]:
        pass
`,
    tests: `${SAMPLE}
def __t_empty():
    assert BinaryTree().breadth_first() == []

__check("empty tree returns []", __t_empty)

def __t_order():
    assert __sample().breadth_first() == ["A", "B", "C", "D", "E", "F"]

__check("visits level by level", __t_order)
`
  },
  {
    id: 'tr-search',
    title: '7. BST search',
    prompt: `A BST class owns self.root so every operation works on the tree object.

search(key) looks up key starting from self.root:
1. If the current node is None, return None.
2. If key equals node.data, return that node.
3. If key is smaller, search the left child.
4. If key is larger, search the right child.`,
    starterCode: `${BST_CLASS}
    def search(self, key: int) -> Node | None:
        pass
`,
    tests: `
def __bst():
    root = Node(8)
    root.left = Node(3)
    root.right = Node(10)
    root.left.left = Node(1)
    root.left.right = Node(6)
    root.left.right.left = Node(4)
    root.left.right.right = Node(7)
    root.right.right = Node(14)
    root.right.right.left = Node(13)
    return BST(root)

def __t_found():
    bst = __bst()
    assert bst.search(7) is bst.root.left.right.right
    assert bst.search(8) is bst.root

__check("finds a key in the middle and at the root", __t_found)

def __t_missing():
    assert __bst().search(9) is None
    assert BST().search(1) is None

__check("returns None when the key is absent", __t_missing)
`
  },
  {
    id: 'tr-insert',
    title: '8. BST insert',
    prompt: `insert(key) adds key to the BST and updates self.root when the tree is empty.

Using a recursive helper (or a loop from self.root):
1. If the current node is None, return Node(key).
2. If key is smaller, set node.left = _insert(node.left, key).
3. If key is larger, set node.right = _insert(node.right, key).
4. Assign the result back to self.root.

Equal keys are not inserted again — leave the tree unchanged if key is already present.`,
    starterCode: `${BST_CLASS}
    def insert(self, key: int) -> None:
        pass
`,
    tests: `
def __t_root():
    bst = BST()
    bst.insert(8)
    assert bst.root is not None
    assert bst.root.data == 8 and bst.root.left is None and bst.root.right is None

__check("insert into empty tree sets self.root", __t_root)

def __t_children():
    bst = BST()
    for key in [8, 3, 10, 1, 6]:
        bst.insert(key)
    assert bst.root.data == 8
    assert bst.root.left.data == 3 and bst.root.right.data == 10
    assert bst.root.left.left.data == 1 and bst.root.left.right.data == 6

__check("attaches each key where the search falls off", __t_children)

def __t_nine():
    bst = BST()
    for key in [8, 3, 10, 14]:
        bst.insert(key)
    bst.insert(9)
    assert bst.root.right.data == 10
    assert bst.root.right.left.data == 9
    assert bst.root.right.right.data == 14

__check("9 becomes the left child of 10", __t_nine)

def __t_duplicate():
    bst = BST()
    bst.insert(8)
    bst.insert(3)
    bst.insert(8)
    assert bst.root.data == 8 and bst.root.left.data == 3 and bst.root.right is None

__check("duplicate key leaves the tree unchanged", __t_duplicate)
`
  },
  {
    id: 'tr-delete',
    title: '9. BST delete',
    prompt: `delete(key) removes key from the BST and updates self.root.

Search from self.root. Go left if key is smaller, right if larger. When you find the node:

1. Leaf, or only one child: replace it with the remaining child, or with None if it is a leaf.
2. Two children: copy the in-order successor (the smallest key in the right subtree) into the node, then delete that successor.

Assign the result back to self.root so deleting the root works in every case. A missing key, or a delete on an empty tree, leaves the tree unchanged.`,
    starterCode: `${BST_CLASS}
    def delete(self, key: int) -> None:
        pass
`,
    tests: `
def __tree():
    root = Node(8)
    root.left = Node(3)
    root.right = Node(10)
    root.left.left = Node(1)
    root.left.right = Node(6)
    root.left.right.left = Node(4)
    root.left.right.right = Node(7)
    root.right.right = Node(14)
    root.right.right.left = Node(13)
    return BST(root)

def __t_leaf():
    bst = __tree()
    bst.delete(7)
    assert bst.root.left.right.right is None
    assert bst.root.left.right.data == 6

__check("deletes a leaf", __t_leaf)

def __t_one_child():
    bst = __tree()
    bst.delete(10)
    assert bst.root.right.data == 14
    assert bst.root.right.left.data == 13

__check("one-child node is replaced by its child", __t_one_child)

def __t_two():
    bst = __tree()
    bst.delete(3)
    assert bst.root.left.data == 4
    assert bst.root.left.left.data == 1
    assert bst.root.left.right.data == 6
    assert bst.root.left.right.left is None
    assert bst.root.left.right.right.data == 7

__check("two-child delete copies the successor", __t_two)

def __t_root_two():
    bst = __tree()
    bst.delete(8)
    assert bst.root.data == 10
    assert bst.root.left.data == 3
    assert bst.root.right.data == 14
    assert bst.root.right.left.data == 13

__check("deletes the root when it has two children", __t_root_two)

def __t_root_deep_successor():
    root = Node(8)
    root.left = Node(3)
    root.right = Node(12)
    root.right.left = Node(10)
    bst = BST(root)
    bst.delete(8)
    assert bst.root.data == 10
    assert bst.root.left.data == 3
    assert bst.root.right.data == 12
    assert bst.root.right.left is None

__check("deletes the root using a deeper in-order successor", __t_root_deep_successor)

def __t_root_leaf():
    bst = BST(Node(8))
    bst.delete(8)
    assert bst.root is None

__check("deleting the only root node leaves self.root as None", __t_root_leaf)

def __t_root_one_child():
    root = Node(8)
    root.right = Node(10)
    bst = BST(root)
    bst.delete(8)
    assert bst.root is not None and bst.root.data == 10

__check("deleting a one-child root updates self.root to its child", __t_root_one_child)

def __t_missing():
    bst = __tree()
    original_root = bst.root
    bst.delete(99)
    assert bst.root is original_root
    assert bst.root.left.data == 3 and bst.root.right.data == 10

__check("a missing key leaves the tree alone", __t_missing)

def __t_empty():
    bst = BST()
    bst.delete(5)
    assert bst.root is None

__check("deleting from an empty BST does nothing", __t_empty)
`
  }
]
