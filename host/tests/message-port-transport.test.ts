import { describe, expect, test } from 'vitest'
import { BridgeConnection } from '@tiny-devkit/bridge'
import { createHostMessageChannelPair, createMessagePortTransport } from '../src/message-port-transport'

describe('message-port transport glue', () => {
  test('performs a handshake over MessageChannel ports', async () => {
    const { hostTransport, peerPort } = createHostMessageChannelPair()
    const host = new BridgeConnection({
      localRole: 'host',
      peerRole: 'service',
      transport: hostTransport,
      respondToHello: false,
    })
    const service = new BridgeConnection({
      localRole: 'service',
      peerRole: 'host',
      transport: createMessagePortTransport(peerPort),
      capabilities: { runtime: 'glass-easel' },
    })
    const ready = await host.handshake()
    expect(ready.capabilities).toEqual({ runtime: 'glass-easel' })
    await host.close()
    await service.close()
  })

  test('transfers binary Uint8Array attachments via postMessage transfer list', async () => {
    const receivedFrames: Array<{ data: unknown; transfer?: Transferable[] }> = []
    const fakePort = {
      onmessage: null as ((event: { data: unknown }) => void) | null,
      postMessage(data: unknown, transfer?: Transferable[]) {
        receivedFrames.push({ data, transfer })
      },
      close() {},
    }
    const transport = createMessagePortTransport(fakePort)
    const payloadBytes = new Uint8Array([0x54, 0x53, 0x4e, 0x4f, 1, 0, 0, 0])
    const bufferRef = payloadBytes.buffer
    transport.send({
      protocolVersion: 1,
      messages: [
        {
          protocolVersion: 1,
          messageId: 'm1',
          kind: 'event',
          domain: 'tree',
          method: 'patch',
          source: 'service',
          target: 'host',
          payload: { pageId: 'page-1', nodeOpsAttachment: 0 },
          timestamp: Date.now(),
        },
      ],
      attachments: [payloadBytes],
    })
    expect(receivedFrames).toHaveLength(1)
    expect(receivedFrames[0]?.transfer).toEqual([bufferRef])
    transport.close()
  })
})
