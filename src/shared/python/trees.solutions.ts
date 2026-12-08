/** Full editor contents that pass each tree exercise. Used by the smoke test only. */
export const TREE_SOLUTIONS: Record<string, string> = {
  'tr-node': `class Node:
    def __init__(self, data: int | str) -> None:
        self.data = data
        self.left = None
        self.right = None
`,
  'tr-build': `class Node:
    def __init__(self, data: int | str) -> None:
        self.data = data
        self.left = None
        self.right = None

class BinaryTree:
    def __init__(self, root: Node | None = None) -> None:
        self.root = root

def build_tree() -> BinaryTree:
    root = Node("A")
    root.left = Node("B")
    root.right = Node("C")
    root.left.left = Node("D")
    root.left.right = Node("E")
    return BinaryTree(root)
`,
  'tr-preorder': `class Node:
    def __init__(self, data: int | str) -> None:
        self.data = data
        self.left = None
        self.right = None

class BinaryTree:
    def __init__(self, root: Node | None = None) -> None:
        self.root = root

    def pre_order(self) -> list[int | str]:
        def visit(node: Node | None) -> list[int | str]:
            if node is None:
                return []
            return [node.data] + visit(node.left) + visit(node.right)

        return visit(self.root)
`,
  'tr-inorder': `class Node:
    def __init__(self, data: int | str) -> None:
        self.data = data
        self.left = None
        self.right = None

class BinaryTree:
    def __init__(self, root: Node | None = None) -> None:
        self.root = root

    def in_order(self) -> list[int | str]:
        def visit(node: Node | None) -> list[int | str]:
            if node is None:
                return []
            return visit(node.left) + [node.data] + visit(node.right)

        return visit(self.root)
`,
  'tr-postorder': `class Node:
    def __init__(self, data: int | str) -> None:
        self.data = data
        self.left = None
        self.right = None

class BinaryTree:
    def __init__(self, root: Node | None = None) -> None:
        self.root = root

    def post_order(self) -> list[int | str]:
        def visit(node: Node | None) -> list[int | str]:
            if node is None:
                return []
            return visit(node.left) + visit(node.right) + [node.data]

        return visit(self.root)
`,
  'tr-bfs': `class Node:
    def __init__(self, data: int | str) -> None:
        self.data = data
        self.left = None
        self.right = None

class BinaryTree:
    def __init__(self, root: Node | None = None) -> None:
        self.root = root

    def breadth_first(self) -> list[int | str]:
        if self.root is None:
            return []
        order = []
        waiting = [self.root]
        while waiting:
            node = waiting.pop(0)
            order.append(node.data)
            if node.left is not None:
                waiting.append(node.left)
            if node.right is not None:
                waiting.append(node.right)
        return order
`,
  'tr-search': `class Node:
    def __init__(self, data: int | str) -> None:
        self.data = data
        self.left = None
        self.right = None

class BST:
    def __init__(self, root: Node | None = None) -> None:
        self.root = root

    def search(self, key: int) -> Node | None:
        def _search(node: Node | None) -> Node | None:
            if node is None:
                return None
            if key == node.data:
                return node
            if key < node.data:
                return _search(node.left)
            return _search(node.right)

        return _search(self.root)
`,
  'tr-insert': `class Node:
    def __init__(self, data: int | str) -> None:
        self.data = data
        self.left = None
        self.right = None

class BST:
    def __init__(self, root: Node | None = None) -> None:
        self.root = root

    def insert(self, key: int) -> None:
        def _insert(node: Node | None) -> Node:
            if node is None:
                return Node(key)
            if key < node.data:
                node.left = _insert(node.left)
            elif key > node.data:
                node.right = _insert(node.right)
            return node

        self.root = _insert(self.root)
`,
  'tr-delete': `class Node:
    def __init__(self, data: int | str) -> None:
        self.data = data
        self.left = None
        self.right = None

class BST:
    def __init__(self, root: Node | None = None) -> None:
        self.root = root

    def delete(self, key: int) -> None:
        def _delete(node: Node | None, target: int) -> Node | None:
            if node is None:
                return None
            if target < node.data:
                node.left = _delete(node.left, target)
            elif target > node.data:
                node.right = _delete(node.right, target)
            else:
                if node.left is None:
                    return node.right
                if node.right is None:
                    return node.left
                successor = node.right
                while successor.left is not None:
                    successor = successor.left
                node.data = successor.data
                node.right = _delete(node.right, successor.data)
            return node

        self.root = _delete(self.root, key)
`
}
