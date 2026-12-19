export type FoundationState = 'INITIALIZING' | 'READY' | 'UNAVAILABLE';
export interface FoundationReadiness {
  state: FoundationState;
  diagnosticsExposed: false;
}
