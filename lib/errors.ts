export class ValidationError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.status = status;
  }
}

export class AuthenticationError extends Error{
  status: number;
  constructor(message: string, status = 400){
    super(message);
    this.status = status;
  }
}
