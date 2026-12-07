import Filter from "../../ui/Filter";
import SortBy from "../../ui/SortBy";
import TableOperation from "../../ui/TableOperation";

const FilterOperation = () => {
  return (
    <TableOperation>
      <Filter
        filterField={"Academic Year"}
        options={[
          {
            value: "All",
            label: "All",
          },
          {
            value: "2023-2024",
            label: "2023-2024",
          },
          {
            value: "2024-2025",
            label: "2024-2025",
          },
          {
            value: "2025-2026",
            label: "2025-2026",
          },
          {
            value: "2026-2027",
            label: "2026-2027",
          },
        ]}
      />

      <SortBy
        sortField={"KRA"}
        options={[
          { value: "all", label: "All Key Results Area" },
          {
            value: "Capacity",
            label: "KRA 1.1: Capacity",
          },
          { value: "Dissemination", label: "KRA 1.2: Dissemination" },
          { value: "Copyrighted", label: "KRA 1.3: Copyrighted" },
          { value: "Publication", label: "KRA 1.4: Publication" },
          { value: "Linkages", label: "KRA 1.5: Linkages" },
        ]}
      />
    </TableOperation>
  );
};

export default FilterOperation;
