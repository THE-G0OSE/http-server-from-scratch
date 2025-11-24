export type Token = [string, string];
export interface ConfigDict  {[key: string]: string | ConfigDict | Array<string | ConfigDict>}