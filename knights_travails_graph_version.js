function createCoordinationsOfChess() {
  const arrayOfVertices = [];
  for (let i = 0; i <= 7; i++) {
    for (let j = 0; j <= 7; j++) {
      const square = [i, j];
      arrayOfVertices.push(square);
    }
  }
  return arrayOfVertices;
}

class Graph {
  constructor() {
    this.graph = [];
  }

  createAdjacencyList() {
    const allVertices = createCoordinationsOfChess();
    allVertices.forEach((vertex) => {
      const obj = {};
      obj.vertex = vertex;
      obj.possibleMoves = nextSteps(vertex);
      obj.path = [];
      this.graph.push(obj);
    });
  }

  knightMoves(from, to) {
    if (isViable(from) && isViable(to)) {
      const start = this.graph.filter((graph) => isEqual(from, graph.vertex));
      let startSquare = start[0];
      let queue = [startSquare];
      let visitedVertices = [];
      while (!isEqual(queue[0].vertex, to)) {
        visitedVertices.push(queue[0].vertex);
        queue[0].possibleMoves.forEach((move) => {
          const moveData = this.graph.filter((graph) =>
            isEqual(move, graph.vertex)
          );
          if (!checkIfRepeated(moveData[0].vertex, visitedVertices)) {
            moveData[0].path = [queue[0]];
            moveData[0].path = moveData[0].path.concat(queue[0].path);
            queue.push(moveData[0]);
          }
        });
        queue = queue.slice(1);
      }
      const shortestPathway = [];
      for (let i = queue[0].path.length - 1; i >= 0; i--) {
        shortestPathway.push(queue[0].path[i].vertex);
      }
      shortestPathway.push(queue[0].vertex);
      return `You made it in ${
        shortestPathway.length - 1
      } moves!  Here's your path: [${shortestPathway.join('] => [')}]`;
    } else {
      return 'Wrong Coordinates!';
    }
  }
}

function nextSteps(start) {
  const first = [start[0] + 1, start[1] + 2];
  const second = [start[0] - 1, start[1] + 2];
  const third = [start[0] + 1, start[1] - 2];
  const fourth = [start[0] - 1, start[1] - 2];
  const fifth = [start[0] + 2, start[1] + 1];
  const sixth = [start[0] - 2, start[1] + 1];
  const seventh = [start[0] + 2, start[1] - 1];
  const eighth = [start[0] - 2, start[1] - 1];

  const arraysOfNextSteps = [];

  if (isViable(first)) {
    arraysOfNextSteps.push(first);
  }
  if (isViable(second)) {
    arraysOfNextSteps.push(second);
  }
  if (isViable(third)) {
    arraysOfNextSteps.push(third);
  }
  if (isViable(fourth)) {
    arraysOfNextSteps.push(fourth);
  }
  if (isViable(fifth)) {
    arraysOfNextSteps.push(fifth);
  }
  if (isViable(sixth)) {
    arraysOfNextSteps.push(sixth);
  }
  if (isViable(seventh)) {
    arraysOfNextSteps.push(seventh);
  }
  if (isViable(eighth)) {
    arraysOfNextSteps.push(eighth);
  }

  return arraysOfNextSteps;
}

function isViable(coordinate) {
  if (Array.isArray(coordinate)) {
    if (coordinate.length === 2) {
      if (
        coordinate[0] < 0 ||
        coordinate[0] > 7 ||
        coordinate[1] < 0 ||
        coordinate[1] > 7
      ) {
        return false;
      } else {
        return true;
      }
    } else {
      console.log('Not correct format');
      return false;
    }
  }
  console.log('Not correct format');
  return false;
}

function isEqual(vertex1, vertex2) {
  if (vertex1[0] === vertex2[0] && vertex1[1] === vertex2[1]) {
    return true;
  } else {
    return false;
  }
}

function checkIfRepeated(testVertex, oldVerctices) {
  let status = false;
  oldVerctices.forEach((vertex) => {
    if (isEqual(vertex, testVertex)) {
      status = true;
    }
  });

  return status;
}

const chessBoard = new Graph();
chessBoard.createAdjacencyList();
console.log(chessBoard.knightMoves([0, 0], [7, 7]));
