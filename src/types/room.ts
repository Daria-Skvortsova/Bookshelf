export type RoomItem = {
  id: string
  assetId: string
  x: number
  y: number 
  width: number
  height: number
  layer: 'walls' | 'floor' | 'ceiling' | 'furniture' | 'decor'
}

export type CategoryAsset = {
  id: string
  src: string
}

export type CanvasSize = {
  width: number
  height: number
}

export type RoomAppearance = {
  wallSrc: string
  floorSrc:string
  ceilingSrc:string
}