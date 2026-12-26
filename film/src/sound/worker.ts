import { BEDS, VOICES, type Bed, type Voice, type Wave } from './voices'

/** Computing all sounds takes most of a second. Off the main thread, in the order the film needs them. */
export interface Made { id: Voice | Bed; w: Wave }
onmessage = (e: MessageEvent<number>) => {
  const first: (Voice | Bed)[] = ['key', 'crack', 'tap', 'wind', 'arrive'], all = { ...VOICES, ...BEDS }
  for (const id of new Set([...first, ...(Object.keys(all) as (Voice | Bed)[])])) { const w = all[id](e.data); (postMessage as (m: Made, t: Transferable[]) => void)({ id, w }, [w[0].buffer, w[1].buffer]) }
  close()
}
