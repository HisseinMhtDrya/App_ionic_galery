declare module '*.css' {
  const content: { [className: string]: string };
  export default content;
}

declare module '*.scss' {
  const content: { [className: string]: string };
  export default content;
}

// Déclarations pour les types manquants
declare module 'babel__core' {
  export interface TransformOptions {}
}

declare module 'babel__generator' {
  export interface GeneratorOptions {}
}

declare module 'babel__template' {
  export interface TemplateOptions {}
}

declare module 'babel__traverse' {
  export interface TraverseOptions {}
}

declare module 'estree' {
  export interface BaseNode {
    type: string;
    loc?: SourceLocation;
  }
  
  export interface SourceLocation {
    start: Position;
    end: Position;
    source?: string;
  }
  
  export interface Position {
    line: number;
    column: number;
  }
}

// Déclaration pour les tests
declare const test: (name: string, fn: () => void) => void;
declare const expect: (value: any) => any;
declare const describe: (name: string, fn: () => void) => void;
declare const it: (name: string, fn: (done: () => void) => void) => void;
declare const before: (fn: () => void) => void;
declare const after: (fn: () => void) => void;
declare const beforeEach: (fn: () => void) => void;
declare const afterEach: (fn: () => void) => void;
