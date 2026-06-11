import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../store";
import { fetchUsers, deleteUser } from "../store/slices/userSlice";
import { selectUserList, selectUserTotal, selectUsersLoading } from "../store/selectors";
import { Container }  from "../components/layout/Container";
import { PageHeader } from "../components/layout/PageHeader";
import { Card }       from "../components/layout/Card";
import { Table }      from "../components/ui/Table";
import { Pagination } from "../components/ui/Pagination";
import { Badge }      from "../components/ui/Badge";
import { Button }     from "../components/ui/Button";
import { SearchField } from "../components/form/SearchField";
import { useDebounce } from "../hooks/useDebounce";
import { useDisclosure } from "../hooks/useDisclosure";
import { Modal }      from "../components/ui/Modal";
import { User }       from "../store/slices/userSlice";
import { Trash2, Pencil } from "lucide-react";

const LIMIT = 10;

export default function UsersPage() {
  const dispatch = useAppDispatch();
  const users    = useAppSelector(selectUserList);
  const total    = useAppSelector(selectUserTotal);
  const loading  = useAppSelector(selectUsersLoading);

  const [page, setPage]       = useState(1);
  const [search, setSearch]   = useState("");
  const debouncedSearch       = useDebounce(search, 400);
  const deleteModal           = useDisclosure();
  const [target, setTarget]   = useState<User | null>(null);

  useEffect(() => {
    dispatch(fetchUsers({ page, limit: LIMIT, search: debouncedSearch }));
  }, [dispatch, page, debouncedSearch]);

  const handleDeleteConfirm = async () => {
    if (target) {
      await dispatch(deleteUser(target.id));
      deleteModal.close();
      setTarget(null);
    }
  };

  return (
    <Container className="py-8">
      <PageHeader
        title="Users"
        description="Manage all registered users"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Users" }]}
        actions={<Button size="sm">+ Add User</Button>}
      />

      <Card noPadding>
        <div className="flex items-center justify-between p-4 border-b border-slate-100">
          <SearchField onSearch={setSearch} placeholder="Search by name or email…" className="w-72" />
        </div>

        <Table<User>
          rowKey={(r) => r.id}
          data={users}
          loading={loading}
          columns={[
            { key: "name",   header: "Name",   sortable: true },
            { key: "email",  header: "Email" },
            { key: "role",   header: "Role",   render: (r) => <Badge variant="primary" className="capitalize">{r.role}</Badge> },
            { key: "status", header: "Status", render: (r) => (
              <Badge variant={r.status === "active" ? "success" : "default"} className="capitalize">{r.status}</Badge>
            )},
            { key: "createdAt", header: "Joined", render: (r) => new Date(r.createdAt).toLocaleDateString() },
            { key: "actions", header: "", width: "100px", render: (r) => (
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" aria-label="Edit"><Pencil className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" aria-label="Delete" onClick={() => { setTarget(r); deleteModal.open(); }}>
                  <Trash2 className="h-4 w-4 text-red-400" />
                </Button>
              </div>
            )},
          ]}
        />

        <div className="px-4">
          <Pagination
            page={page}
            totalPages={Math.ceil(total / LIMIT)}
            total={total}
            limit={LIMIT}
            onPageChange={setPage}
          />
        </div>
      </Card>

      <Modal
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.close}
        title="Delete user"
        description={`Are you sure you want to delete ${target?.name}? This action cannot be undone.`}
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={deleteModal.close}>Cancel</Button>
            <Button variant="danger" onClick={handleDeleteConfirm}>Delete</Button>
          </div>
        }
      >
        <p className="text-sm text-slate-500">All data associated with this user will be permanently removed.</p>
      </Modal>
    </Container>
  );
}
