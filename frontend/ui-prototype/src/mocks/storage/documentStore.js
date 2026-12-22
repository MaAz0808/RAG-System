import { openDB } from "idb";

let databasePromise;

const MAX_FILE_SIZE = 20 * 1024 * 1024;
const MAX_FILES = 10;

function getDatabase() {
  if (!databasePromise) {
    databasePromise = openDB("intellistudy_documents", 1, {
      upgrade(db) {
        if (!db.objectStoreNames.contains("documents")) {
          const store = db.createObjectStore("documents", {
            keyPath: "id",
          });

          store.createIndex("ownerId", "ownerId");
        }
      },
    });
  }

  return databasePromise;
}

function getExtension(fileName) {
  const lastDot = fileName.lastIndexOf(".");

  if (lastDot <= 0) {
    return "";
  }

  return fileName.slice(lastDot + 1).toLowerCase();
}

function getFileCategory(extension) {
  const categories = {
    pdf: ["pdf"],

    document: ["doc", "docx", "odt", "rtf"],

    presentation: ["ppt", "pptx", "odp"],

    spreadsheet: ["xls", "xlsx", "csv", "ods"],

    text: ["txt", "md", "log", "json", "xml"],

    image: ["png", "jpg", "jpeg", "webp", "gif", "svg", "bmp"],

    audio: ["mp3", "wav", "aac", "ogg", "m4a"],

    video: ["mp4", "avi", "mov", "mkv", "webm"],

    code: [
      "java", "py", "js", "jsx", "ts", "tsx",
      "html", "css", "cpp", "c", "cs",
      "sql", "go", "php", "rb"
    ],

    archive: ["zip", "rar", "7z", "tar", "gz"],
  };

  for (const [category, extensions] of Object.entries(categories)) {
    if (extensions.includes(extension)) {
      return category.toUpperCase();
    }
  }

  return "OTHER";
}

function getMetadata(document) {
  const metadata = { ...document };

  delete metadata.file;

  metadata.extension =
    metadata.extension ?? getExtension(metadata.name);

  metadata.category =
    metadata.category ?? getFileCategory(metadata.extension);

  return metadata;
}

export function validateFile(file) {
  if (!(file instanceof File)) {
    throw new Error("Invalid file.");
  }

  if (file.size === 0) {
    throw new Error(`${file.name} is empty.`);
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new Error(`${file.name} exceeds the 20 MB limit.`);
  }
}

export async function addDocuments(ownerId, files) {
  if (!ownerId) {
    throw new Error("User authentication required.");
  }

  if (files.length === 0) {
    throw new Error("Please select at least one file.");
  }

  if (files.length > MAX_FILES) {
    throw new Error("You can upload up to 10 files at a time.");
  }

  for (const file of files) {
    validateFile(file);
  }

  const documents = files.map((file) => {
    const extension = getExtension(file.name);

    return {
      id: crypto.randomUUID(),

      ownerId: String(ownerId),

      name: file.name,

      size: file.size,

      type: file.type || "application/octet-stream",

      extension,

      category: getFileCategory(extension),

      uploadedAt: new Date().toISOString(),

      status: "UPLOADED",

      pageCount: null,

      file,
    };
  });

  const db = await getDatabase();

  const transaction = db.transaction(
    "documents",
    "readwrite"
  );

  for (const document of documents) {
    await transaction.store.add(document);
  }

  await transaction.done;

  return documents.map(getMetadata);
}

export async function getDocuments(ownerId) {
  const db = await getDatabase();

  const documents = await db.getAllFromIndex(
    "documents",
    "ownerId",
    String(ownerId)
  );

  return documents
    .map(getMetadata)
    .sort(
      (a, b) =>
        new Date(b.uploadedAt) -
        new Date(a.uploadedAt)
    );
}

export async function getDocument(ownerId, documentId) {
  const db = await getDatabase();

  const document = await db.get(
    "documents",
    documentId
  );

  if (
    !document ||
    document.ownerId !== String(ownerId)
  ) {
    return null;
  }

  return document;
}

export async function deleteDocument(ownerId, documentId) {
  const db = await getDatabase();

  const transaction = db.transaction(
    "documents",
    "readwrite"
  );

  const document =
    await transaction.store.get(documentId);

  if (
    !document ||
    document.ownerId !== String(ownerId)
  ) {
    await transaction.done;
    return false;
  }

  await transaction.store.delete(documentId);

  await transaction.done;

  return true;
}