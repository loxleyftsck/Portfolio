"""Build an undirected contact graph from the public CARL-DTN trace.

Portfolio follow-up, independent of the original routing experiments.
Requires Python 3 and NetworkX. Run with python carl-contacts.py.
"""
from urllib.request import urlopen

import networkx as nx

TRACE = (
    "https://raw.githubusercontent.com/loxleyftsck/Routing-Berbasis-Sadar-Konteks/"
    "59bb8ba5611381c1e67b8b4cb5ce5b7297282f38/Haggle3-Infocom5.csv"
)


def contact_graph(events):
    graph = nx.Graph()
    for event in events:
        if not event.strip():
            continue
        _, kind, a, b, state = event.split()
        if kind == "CONN" and state == "up" and a != b:
            graph.add_edge(a, b)
    return graph


if __name__ == "__main__":
    with urlopen(TRACE, timeout=30) as response:
        graph = contact_graph(line.decode("utf-8") for line in response)
    print("Observed nodes", graph.number_of_nodes())
    print("Distinct contact pairs", graph.number_of_edges())
    print("Connected components", nx.number_connected_components(graph))
