import { Request, Response } from 'express'
import { uploadLargeFileInChunks, bucketName } from '../../../../lib/aws/s3'

export async function UploadController(req: Request, res: Response) {
    try {

        if (!req.file) {
            return res
                .status(400)
                .json({
                    message: "Nenhum arquivo selecionaod"
                })
        }

        const { originalname, buffer } = req.file
        const key = `${Date.now()}_${originalname.replace(/\s+/g, '_')}`

        await uploadLargeFileInChunks(buffer, bucketName, key)

        res
            .status(200)
            .json({
                message: "Upload realizado com sucesso",
                fileKey: key,
                url: `https://${bucketName}.s3.amazonaws.com/${encodeURIComponent(key)}`,
            });

    } catch (err) {
        res
            .status(400)
            .json({
                message: "Error"
            })
    }
}