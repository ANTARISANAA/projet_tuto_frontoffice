export class UnreachableContextError extends Error {
  constructor(contextName: string) {
    super(`Unreachable Context: ${contextName}`);
  }
}
