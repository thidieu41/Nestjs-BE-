export class ResponseData<T> {
  data: T | T[];
  stateCode: number;
  message: string;

  constructor(data: T | T[], stateCode: number, message: string) {
    this.data = data;
    this.stateCode = stateCode;
    this.message = message;

    return this;
  }
}
