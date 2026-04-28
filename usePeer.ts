import { useEffect, useState } from 'react'
import Peer from 'peerjs'

export function usePeer() {
  const [peer, setPeer] = useState<Peer | null>(null)
  const [myId, setMyId] = useState<string>('')

  useEffect(() => {
    const newPeer = new Peer()
    
    newPeer.on('open', (id) => {
      setMyId(id)
      setPeer(newPeer)
    })

    return () => {
      newPeer.destroy()
    }
  }, [])

  return { peer, myId }
}
