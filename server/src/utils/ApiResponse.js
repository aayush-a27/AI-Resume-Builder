export class ApiResponse {
  constructor(data, message = 'Success', meta = undefined) {
    this.success = true;
    this.message = message;
    this.data = data;
    if (meta) this.meta = meta;
  }
}
