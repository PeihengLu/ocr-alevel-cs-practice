/** Full editor contents that pass each graph exercise. Used by the smoke test only. */
export const GRAPH_SOLUTIONS: Record<string, string> = {
  'gr-create': `class Graph:
    def __init__(self, vertices: list[str]) -> None:
        self.adj: dict[str, list[str]] = {vertex: [] for vertex in vertices}
`,
  'gr-add-undirected': `class Graph:
    def __init__(self, vertices: list[str]) -> None:
        self.adj: dict[str, list[str]] = {vertex: [] for vertex in vertices}

    def add_edge(self, a: str, b: str) -> None:
        if b not in self.adj[a]:
            self.adj[a].append(b)
        if a not in self.adj[b]:
            self.adj[b].append(a)
`,
  'gr-add-directed': `class Graph:
    def __init__(self, vertices: list[str]) -> None:
        self.adj: dict[str, list[str]] = {vertex: [] for vertex in vertices}

    def add_arc(self, a: str, b: str) -> None:
        if b not in self.adj[a]:
            self.adj[a].append(b)
`,
  'gr-remove-edge': `class Graph:
    def __init__(self, vertices: list[str]) -> None:
        self.adj: dict[str, list[str]] = {vertex: [] for vertex in vertices}

    def remove_edge(self, a: str, b: str, directed: bool) -> None:
        if b in self.adj[a]:
            self.adj[a].remove(b)
        if not directed and a in self.adj[b]:
            self.adj[b].remove(a)
`,
  'gr-remove-vertex': `class Graph:
    def __init__(self, vertices: list[str]) -> None:
        self.adj: dict[str, list[str]] = {vertex: [] for vertex in vertices}

    def remove_vertex(self, vertex: str) -> None:
        del self.adj[vertex]
        for neighbours in self.adj.values():
            if vertex in neighbours:
                neighbours.remove(vertex)
`,
  'gr-neighbours': `class Graph:
    def __init__(self, vertices: list[str]) -> None:
        self.adj: dict[str, list[str]] = {vertex: [] for vertex in vertices}

    def neighbours(self, vertex: str) -> list[str]:
        return list(self.adj[vertex])

    def degree(self, vertex: str) -> int:
        return len(self.adj[vertex])
`,
  'gr-bfs': `class Graph:
    def __init__(self, vertices: list[str]) -> None:
        self.adj: dict[str, list[str]] = {vertex: [] for vertex in vertices}

    def breadth_first(self, start: str) -> list[str]:
        visited = {start}
        waiting = [start]
        order = []
        while waiting:
            vertex = waiting.pop(0)
            order.append(vertex)
            for neighbour in self.adj[vertex]:
                if neighbour not in visited:
                    visited.add(neighbour)
                    waiting.append(neighbour)
        return order
`,
  'gr-dfs': `class Graph:
    def __init__(self, vertices: list[str]) -> None:
        self.adj: dict[str, list[str]] = {vertex: [] for vertex in vertices}

    def depth_first(self, start: str) -> list[str]:
        visited = set()
        order = []

        def visit(vertex: str) -> None:
            visited.add(vertex)
            order.append(vertex)
            for neighbour in self.adj[vertex]:
                if neighbour not in visited:
                    visit(neighbour)

        visit(start)
        return order
`
}
