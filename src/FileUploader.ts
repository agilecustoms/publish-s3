import * as core from '@actions/core'
import {
  S3Client,
  PutObjectCommand,
  DeleteObjectsCommand,
  ListObjectsV2Command,
  type _Object, type PutObjectCommandInput, type ObjectIdentifier
} from '@aws-sdk/client-s3'
import type { MetadataBearer } from '@smithy/types/dist-types/response'
import { type FileInfo, FileService } from './FileService'

export class FileUploader {
  constructor(
    private readonly fileService: FileService,
    private readonly s3Client: S3Client
  ) {}

  public async upload(srcDir: string, bucket: string, bucketDir: string, service: string, rawVersions: string,
    devRelease: boolean): Promise<void> {
    const versions = rawVersions.trim().split(/\s+/)
    if (bucketDir && !bucketDir.endsWith('/')) {
      bucketDir += '/'
    }

    const files = this.fileService.listFiles(srcDir)
    const uploadPromises = versions.map(version =>
      this.uploadDir(srcDir, files, bucket, `${bucketDir}${service}/${version}`, devRelease)
    )
    await Promise.all(uploadPromises)
    core.info('Upload complete')
  }

  private async uploadDir(
    srcDir: string, files: FileInfo[], bucket: string, bucketDir: string, devRelease: boolean
  ): Promise<void> {
    // dev-release role can't delete, old files expire by lifecycle rule
    if (!devRelease) {
      await this.deleteObjectsInDir(files, bucket, bucketDir)
    }

    const tags = devRelease ? 'Release=false' : 'Release=true'
    core.info(`Uploading ${srcDir}/* to ${bucket}/${bucketDir} with tags ${tags}`)

    for (const file of files) {
      core.debug(`uploading ${file.relativePath}`)
      if (!file.content) {
        const filePath = `${srcDir}/${file.relativePath}`
        file.content = this.fileService.readFile(filePath)
      }
      const input: PutObjectCommandInput = {
        Bucket: bucket,
        Key: `${bucketDir}/${file.relativePath}`,
        Body: file.content,
        ContentType: file.contentType,
        Tagging: tags
      }
      const output = await this.s3Client.send(new PutObjectCommand(input))
      this.assertStatusCode(output, `Failed to upload ${file.relativePath}`)
    }
  }

  private async deleteObjectsInDir(newFiles: FileInfo[], bucket: string, bucketDir: string): Promise<void> {
    const prefix = `${bucketDir}/`
    // page has up to 1000 objects, same as the limit of DeleteObjects
    let continuationToken: string | undefined
    do {
      const listCommand: ListObjectsV2Command = new ListObjectsV2Command({
        Bucket: bucket,
        Prefix: prefix,
        ContinuationToken: continuationToken
      })
      const listOutput = await this.s3Client.send(listCommand)
      this.assertStatusCode(listOutput, `Failed to list ${bucket}/${bucketDir}`)
      continuationToken = listOutput.NextContinuationToken
      await this.deleteObjects(listOutput.Contents ?? [], newFiles, bucket, bucketDir)
    } while (continuationToken)
  }

  private async deleteObjects(
    contents: _Object[], newFiles: FileInfo[], bucket: string, bucketDir: string
  ): Promise<void> {
    const prefixLength = `${bucketDir}/`.length
    const newFilesSet = new Set(newFiles.map(file => file.relativePath))
    const keysToDelete: ObjectIdentifier[] = contents
      .filter((obj) => {
        const fileName = obj.Key!.substring(prefixLength) // turn service/latest/index.html into index.html
        return !newFilesSet.has(fileName)
      })
      .map(obj => ({ Key: obj.Key }))
    if (keysToDelete.length === 0) {
      return
    }

    core.info(`Deleting ${keysToDelete.length} files in ${bucket}/${bucketDir}`)

    const deleteObjectsCommand = new DeleteObjectsCommand({
      Bucket: bucket,
      Delete: {
        Objects: keysToDelete,
        Quiet: false
      }
    })
    const deleteOutput = await this.s3Client.send(deleteObjectsCommand)
    this.assertStatusCode(deleteOutput, `Failed to delete ${bucket}/${bucketDir}`)
    if (deleteOutput.Errors && deleteOutput.Errors.length > 0) {
      throw new Error(`Failed to delete some objects: ${JSON.stringify(deleteOutput.Errors)}`)
    }
  }

  private assertStatusCode(output: MetadataBearer, message: string): void {
    const statusCode = output.$metadata.httpStatusCode
    if (statusCode !== 200) {
      throw new Error(`${message}, status code: ${statusCode}`)
    }
  }
}
