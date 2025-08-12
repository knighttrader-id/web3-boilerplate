export interface TxResult { txid: string; status?: "pending"|"success"|"revert" }
export interface ReadOptions { contract: string; method: string; args?: unknown[] }
export interface TxOptions { contract: string; method: string; args?: unknown[] }
export interface BlockchainPort {
  getBalance(address: string): Promise<string>
  read<T = unknown>(opts: ReadOptions): Promise<T>
  tx(opts: TxOptions): Promise<TxResult>
}
