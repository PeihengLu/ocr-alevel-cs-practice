/**
 * Exercises for the Graphs chapter, including BFS and DFS traversal.
 */

import type { PythonExercise } from './linkedList.ts'

const GRAPH = `class Graph:
    def __init__(self, vertices: list[str]) -> None:
        self.adj: dict[str, list[str]] = {vertex: [] for vertex in vertices}
`

const WORKED = `
def __worked():
    # A —— B —— D
    # |    |
    # C —— E
    g = Graph(["A", "B", "C", "D", "E"])
    g.adj = {
        "A": ["B", "C"],
        "B": ["A", "D", "E"],
        "C": ["A", "E"],
        "D": ["B"],
        "E": ["B", "C"],
    }
    return g
`

export const GRAPH_EXERCISES: PythonExercise[] = [
  {
    id: 'gr-create',
    title: '1. The Graph class',
    prompt: `A Graph stores an adjacency list in self.adj: a dictionary mapping each vertex to an empty neighbour list.

Finish __init__ so Graph(["A", "B", "C"]).adj is {"A": [], "B": [], "C": []}.
Each vertex must have its own separate list object.`,
    starterCode: `class Graph:
    def __init__(self, vertices: list[str]) -> None:
        # self.adj = ...
        pass
`,
    tests: `
def __t_empty_lists():
    g = Graph(["A", "B", "C"])
    assert g.adj == {"A": [], "B": [], "C": []}

__check("each vertex starts with an empty list", __t_empty_lists)

def __t_independent():
    g = Graph(["X", "Y"])
    g.adj["X"].append("Y")
    assert g.adj["Y"] == [], "each vertex needs its own list object"

__check("neighbour lists are separate objects", __t_independent)
`
  },
  {
    id: 'gr-add-undirected',
    title: '2. Add an undirected edge',
    prompt: `add_edge(a, b) adds an undirected edge between a and b in self.adj.

Append b to self.adj[a] and a to self.adj[b]. Do not add a neighbour that is already present.

An undirected edge is a route both ways, so both lists change.`,
    starterCode: `${GRAPH}
    def add_edge(self, a: str, b: str) -> None:
        pass
`,
    tests: `
def __t_both():
    g = Graph(["A", "B", "C"])
    g.add_edge("A", "B")
    assert "B" in g.adj["A"] and "A" in g.adj["B"]
    assert g.adj["C"] == []

__check("stores the edge both ways", __t_both)

def __t_once():
    g = Graph(["A", "B"])
    g.add_edge("A", "B")
    g.add_edge("A", "B")
    assert g.adj["A"] == ["B"] and g.adj["B"] == ["A"]

__check("does not duplicate an existing neighbour", __t_once)
`
  },
  {
    id: 'gr-add-directed',
    title: '3. Add a directed edge',
    prompt: `add_arc(a, b) adds a directed edge from a to b only.

Append b to self.adj[a] if it is not already there. Leave self.adj[b] unchanged.

"A": ["B"] means travel from A to B, and says nothing about B to A.`,
    starterCode: `${GRAPH}
    def add_arc(self, a: str, b: str) -> None:
        pass
`,
    tests: `
def __t_one_way():
    g = Graph(["A", "B", "C"])
    g.add_arc("A", "B")
    assert g.adj["A"] == ["B"]
    assert g.adj["B"] == []

__check("stores the arc in one direction only", __t_one_way)

def __t_once():
    g = Graph(["A", "B"])
    g.add_arc("A", "B")
    g.add_arc("A", "B")
    assert g.adj["A"] == ["B"]

__check("does not duplicate an existing neighbour", __t_once)
`
  },
  {
    id: 'gr-remove-edge',
    title: '4. Remove an edge',
    prompt: `remove_edge(a, b, directed) deletes an edge from self.adj.

Remove b from self.adj[a] if present.
If directed is False, also remove a from self.adj[b].
If directed is True, change only self.adj[a].`,
    starterCode: `${GRAPH}
    def remove_edge(self, a: str, b: str, directed: bool) -> None:
        pass
`,
    tests: `
def __t_undirected():
    g = Graph(["A", "B", "C"])
    g.adj = {"A": ["B", "C"], "B": ["A"], "C": ["A"]}
    g.remove_edge("A", "B", False)
    assert g.adj["A"] == ["C"] and g.adj["B"] == [] and g.adj["C"] == ["A"]

__check("undirected remove updates both lists", __t_undirected)

def __t_directed():
    g = Graph(["A", "B"])
    g.adj = {"A": ["B"], "B": ["A"]}
    g.remove_edge("A", "B", True)
    assert g.adj["A"] == [] and g.adj["B"] == ["A"]

__check("directed remove changes only the from-list", __t_directed)
`
  },
  {
    id: 'gr-remove-vertex',
    title: '5. Remove a vertex',
    prompt: `remove_vertex(vertex) deletes a vertex and every edge that named it.

1. Delete that vertex's own entry from self.adj.
2. Remove the vertex from every remaining neighbour list.`,
    starterCode: `${GRAPH}
    def remove_vertex(self, vertex: str) -> None:
        pass
`,
    tests: `${WORKED}
def __t_remove_e():
    g = __worked()
    g.remove_vertex("E")
    assert "E" not in g.adj
    assert g.adj["B"] == ["A", "D"]
    assert g.adj["C"] == ["A"]
    assert g.adj["A"] == ["B", "C"]
    assert g.adj["D"] == ["B"]

__check("deletes the vertex and all references to it", __t_remove_e)
`
  },
  {
    id: 'gr-neighbours',
    title: '6. Neighbours and degree',
    prompt: `neighbours(vertex) returns a new list of that vertex's neighbours, in the same order as stored.
degree(vertex) returns how many edges touch the vertex — the length of its neighbour list.

On an undirected graph, degree is the number of incident edges.`,
    starterCode: `${GRAPH}
    def neighbours(self, vertex: str) -> list[str]:
        pass

    def degree(self, vertex: str) -> int:
        pass
`,
    tests: `${WORKED}
def __t_neighbours():
    g = __worked()
    assert g.neighbours("B") == ["A", "D", "E"]
    out = g.neighbours("B")
    out.append("Z")
    assert g.adj["B"] == ["A", "D", "E"], "return a new list, leave the graph alone"

__check("returns a copy of the neighbour list", __t_neighbours)

def __t_degree():
    g = __worked()
    assert g.degree("A") == 2
    assert g.degree("B") == 3
    assert g.degree("D") == 1

__check("degree is the length of the neighbour list", __t_degree)
`
  },
  {
    id: 'gr-bfs',
    title: '7. Breadth-first traversal',
    prompt: `breadth_first(start) visits vertices level by level from start and returns the visit order.

Use a list as a queue (append / pop(0)) and a visited set:
1. Mark start visited and enqueue it.
2. While the queue is not empty, dequeue a vertex, record it, then enqueue each neighbour from self.adj[vertex] that is not yet visited (mark visited when enqueued).

Neighbours are already stored in alphabetical order on the worked graph.
From A the order is A, B, C, D, E.`,
    starterCode: `${GRAPH}
    def breadth_first(self, start: str) -> list[str]:
        pass
`,
    tests: `${WORKED}
def __t_order():
    assert __worked().breadth_first("A") == ["A", "B", "C", "D", "E"]

__check("BFS from A is A, B, C, D, E", __t_order)

def __t_from_d():
    assert __worked().breadth_first("D") == ["D", "B", "A", "E", "C"]

__check("BFS from D follows neighbours in list order", __t_from_d)
`
  },
  {
    id: 'gr-dfs',
    title: '8. Depth-first traversal',
    prompt: `depth_first(start) follows one path as far as it can, then backtracks. Return the visit order.

A common pattern is a recursive helper with a visited set:
1. Mark the vertex visited and record it.
2. Recurse on each neighbour in self.adj[vertex] that is not yet visited.

From A on the worked graph, the first neighbour is B, then D, then back to B for E, then C.
Order: A, B, D, E, C.`,
    starterCode: `${GRAPH}
    def depth_first(self, start: str) -> list[str]:
        pass
`,
    tests: `${WORKED}
def __t_order():
    assert __worked().depth_first("A") == ["A", "B", "D", "E", "C"]

__check("DFS from A is A, B, D, E, C", __t_order)

def __t_from_c():
    assert __worked().depth_first("C") == ["C", "A", "B", "D", "E"]

__check("DFS from C follows the first unused neighbour each time", __t_from_c)
`
  }
]
