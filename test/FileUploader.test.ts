import { DeleteObjectsCommand, ListObjectsV2Command, type S3Client } from '@aws-sdk/client-s3'
import { describe, expect, it, vi } from 'vitest'
import type { FileService } from '../src/FileService'
import { FileUploader } from '../src/FileUploader'

describe('FileUploader', () => {
  it('should delete old files from all pages', async () => {
    const $metadata = { httpStatusCode: 200 }
    const send = vi.fn(async (command: unknown) => {
      if (command instanceof ListObjectsV2Command) {
        return command.input.ContinuationToken === 'page2'
          ? { $metadata, Contents: [{ Key: 'svc/latest/old2' }] }
          : { $metadata, Contents: [{ Key: 'svc/latest/old1' }], NextContinuationToken: 'page2' }
      }
      return { $metadata }
    })
    const fileService = { listFiles: () => [] } as unknown as FileService
    const uploader = new FileUploader(fileService, { send } as unknown as S3Client)

    await uploader.upload('s3', 'bucket', '', 'svc', 'latest', false)

    const deleted = send.mock.calls.map(([command]) => command)
      .filter(command => command instanceof DeleteObjectsCommand)
      .flatMap(command => command.input.Delete!.Objects!.map(object => object.Key))
    expect(deleted).toEqual(['svc/latest/old1', 'svc/latest/old2'])
  })
})
