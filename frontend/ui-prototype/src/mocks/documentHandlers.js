import { http, HttpResponse, delay } from "msw";

import { getUsers } from "./mockData";

import {
  addDocuments,
  getDocuments,
  getDocument,
  deleteDocument,
  validateFile,
} from "./storage/documentStore";


// Verify mock authentication and USER role.

function withDocumentUser(resolver) {
  return async (context) => {
    try {
      const authorization =
        context.request.headers.get("Authorization");

      const token = authorization?.startsWith("Bearer ")
        ? authorization.slice(7)
        : null;

      const user = getUsers().find(
        (item) =>
          token === `mock-token-${item.id}` &&
          item.status === "ACTIVE"
      );

      if (!user) {
        return HttpResponse.json(
          { message: "Unauthorized" },
          { status: 401 }
        );
      }

      if (user.role !== "USER") {
        return HttpResponse.json(
          { message: "Access denied" },
          { status: 403 }
        );
      }

      return await resolver({
        ...context,
        user,
      });

    } catch (error) {
      console.error("Document API error:", error);

      if (error.name === "QuotaExceededError") {
        return HttpResponse.json(
          { message: "Browser storage is full" },
          { status: 507 }
        );
      }

      return HttpResponse.json(
        { message: "Unable to complete the document operation" },
        { status: 500 }
      );
    }
  };
}


export const documentHandlers = [

  // GET ALL DOCUMENTS

  http.get(
    "/api/documents",
    withDocumentUser(async ({ user }) => {
      await delay(300);

      const documents = await getDocuments(user.id);

      return HttpResponse.json({
        documents,
      });
    })
  ),


  // UPLOAD MULTIPLE FILES

  http.post(
    "/api/documents",
    withDocumentUser(async ({ request, user }) => {
      await delay(500);

      let formData;

      try {
        formData = await request.formData();
      } catch {
        return HttpResponse.json(
          { message: "Invalid upload request" },
          { status: 400 }
        );
      }

      const files = formData.getAll("files");

      if (files.length === 0) {
        return HttpResponse.json(
          { message: "Please select at least one file" },
          { status: 400 }
        );
      }

      if (files.length > 10) {
        return HttpResponse.json(
          { message: "Maximum 10 files allowed per upload" },
          { status: 400 }
        );
      }

      try {
        for (const file of files) {
          validateFile(file);
        }
      } catch (error) {
        return HttpResponse.json(
          { message: error.message },
          { status: 400 }
        );
      }

      const documents = await addDocuments(
        user.id,
        files
      );

      return HttpResponse.json(
        {
          message: "Files uploaded successfully",
          documents,
        },
        { status: 201 }
      );
    })
  ),


  // GET DOCUMENT DETAILS

  http.get(
    "/api/documents/:id",
    withDocumentUser(async ({ params, user }) => {
      await delay(200);

      const document = await getDocument(
        user.id,
        params.id
      );

      if (!document) {
        return HttpResponse.json(
          { message: "Document not found" },
          { status: 404 }
        );
      }

      const metadata = { ...document };

      delete metadata.file;

      return HttpResponse.json({
        document: metadata,
      });
    })
  ),


  // DOWNLOAD DOCUMENT FILE

  http.get(
    "/api/documents/:id/file",
    withDocumentUser(async ({ params, user }) => {
      const document = await getDocument(
        user.id,
        params.id
      );

      if (!document) {
        return HttpResponse.json(
          { message: "Document not found" },
          { status: 404 }
        );
      }

      return new HttpResponse(document.file, {
        status: 200,
        headers: {
          "Content-Type": "application/octet-stream",
          "Content-Disposition": "attachment",
          "Cache-Control": "no-store",
        },
      });
    })
  ),


  // DELETE DOCUMENT

  http.delete(
    "/api/documents/:id",
    withDocumentUser(async ({ params, user }) => {
      await delay(300);

      const deleted = await deleteDocument(
        user.id,
        params.id
      );

      if (!deleted) {
        return HttpResponse.json(
          { message: "Document not found" },
          { status: 404 }
        );
      }

      return HttpResponse.json({
        message: "Document deleted successfully",
      });
    })
  ),
];