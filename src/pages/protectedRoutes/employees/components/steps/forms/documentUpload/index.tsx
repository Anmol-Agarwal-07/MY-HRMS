// Third-party libraries
import { Box } from "@mui/material";
import { useParams } from "react-router-dom";

// Components
import { Loader } from "@/components";
import DocumentsList from "./components/DocumentsList";

// Hooks
import { useGetDocumentTypes } from "@/hooks/employees/useGetDocumentTypes";
import { useGetEmployeeDocuments } from "@/hooks/employees/useGetEmployeeDocuments";

const EmployeeDocuments = () => {
  const { id } = useParams<{ id: string }>();
  const employeeId = Number(id);
  const { data: documents = [], isLoading: documentsLoading } =
    useGetEmployeeDocuments(employeeId);
  const { data: documentTypes = [], isLoading: documentTypesLoading } =
    useGetDocumentTypes();

  if (documentsLoading || documentTypesLoading) {
    return <Loader />;
  }

  return (
    <Box>
      {documentTypes.length > 0 && (
        <DocumentsList
          employeeId={employeeId}
          documentTypes={documentTypes}
          documents={documents}
        />
      )}
    </Box>
  );
};

export default EmployeeDocuments;
