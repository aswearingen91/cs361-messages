import { db } from "@/lib/db";

export async function createUpload({
                                       uuid,
                                       s3_path,
                                       sha256sum,
                                   }: {
    uuid: string;
    s3_path: string;
    sha256sum: string;
}) {
    // ✅ Use Prisma client, not pg Pool
    return await db.upload.create({
        data: { uuid, s3_path, sha256sum },
    });
}

export async function getUploadByUUID(uuid: string) {
    return await db.upload.findUnique({
        where: { uuid },
    });
}

export async function listUploads(limit = 100) {
    return await db.upload.findMany({
        orderBy: { created_at: "desc" },
        take: limit,
    });
}
