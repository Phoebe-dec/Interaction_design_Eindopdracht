import { toMinutes } from '~/lib/time'
import type { GridItem } from './types'

/**
 * Verdeelt blokken die tegelijk vallen over "lanes" (naast elkaar),
 * zodat ze elkaar niet bedekken.
 */
export function layoutLanes(items: GridItem[]) {
  const sorted = [...items].sort(
    (a, b) => toMinutes(a.start) - toMinutes(b.start) || toMinutes(b.end) - toMinutes(a.end),
  )
  const result = new Map<string, { lane: number; lanes: number }>()

  let cluster: GridItem[] = []
  let laneEnds: number[] = []
  let clusterEnd = -1

  const closeCluster = () => {
    for (const item of cluster) result.get(item.id)!.lanes = laneEnds.length
    cluster = []
    laneEnds = []
  }

  for (const item of sorted) {
    const start = toMinutes(item.start)
    const end = toMinutes(item.end)
    if (start >= clusterEnd) closeCluster()

    let lane = laneEnds.findIndex((laneEnd) => laneEnd <= start)
    if (lane === -1) {
      lane = laneEnds.length
      laneEnds.push(end)
    } else {
      laneEnds[lane] = end
    }
    cluster.push(item)
    result.set(item.id, { lane, lanes: 1 })
    clusterEnd = Math.max(clusterEnd, end)
  }
  closeCluster()
  return result
}
