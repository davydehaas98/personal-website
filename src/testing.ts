// The message of the error that run throws, or undefined, so a test can compare it as part of one object.
export const errorOf = (run: () => unknown): string | undefined => {
  try {
    run()
    return undefined
  } catch (error) {
    return error instanceof Error ? error.message : String(error)
  }
}
