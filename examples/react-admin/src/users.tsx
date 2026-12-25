import {
  Avatar, Badge, Button, DataTable, Dialog, Field, Input, Menu, PageHeader, Pagination, Select, toast, type Column,
} from "@harbor-mint/react";
import { Ellipsis, Pause, Play, Plus, Trash2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import {
  checkInvite, filterUsers, formatDate, initialUsers, invitedUser, roles, statusTone, type Role, type User,
} from "../../shared/data";

const PAGE_SIZE = 8;

export function UsersPage() {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [page, setPage] = useState(1);
  const [inviting, setInviting] = useState(false);
  const [removing, setRemoving] = useState<User | null>(null);

  const matches = filterUsers(users, search, role);
  const pageCount = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));

  function toggleSuspended(user: User) {
    const status = user.status === "Suspended" ? "Active" : "Suspended";
    setUsers(users.map((entry) => (entry.id === user.id ? { ...entry, status } : entry)));
    toast({ title: `${user.name} is now ${status.toLowerCase()}`, tone: "success" });
  }

  function remove(user: User) {
    setUsers(users.filter((entry) => entry.id !== user.id));
    setRemoving(null);
    toast({ title: `${user.name} was removed`, tone: "success" });
  }

  const columns: Column<User>[] = [
    {
      key: "name",
      header: "Name",
      sortable: true,
      render: (user) => (
        <div className="flex items-center gap-3">
          <Avatar name={user.name} />
          <div>
            <div className="font-medium">{user.name}</div>
            <div className="text-xs text-muted">{user.email}</div>
          </div>
        </div>
      ),
    },
    { key: "role", header: "Role", sortable: true },
    { key: "status", header: "Status", sortable: true, render: (user) => <Badge tone={statusTone[user.status]}>{user.status}</Badge> },
    { key: "lastSeen", header: "Last seen", sortable: true, render: (user) => formatDate(user.lastSeen) },
    {
      key: "actions",
      header: "Actions",
      headerHidden: true,
      align: "end",
      render: (user) => {
        const suspended = user.status === "Suspended";
        return (
          <Menu
            label={`Actions for ${user.name}`}
            iconOnly
            trigger={<Ellipsis aria-hidden />}
            items={[
              {
                label: suspended ? "Reactivate" : "Suspend",
                icon: suspended ? <Play aria-hidden /> : <Pause aria-hidden />,
                onSelect: () => toggleSuspended(user),
              },
              { label: "Remove", icon: <Trash2 aria-hidden />, danger: true, onSelect: () => setRemoving(user) },
            ]}
          />
        );
      },
    },
  ];

  return (
    <>
      <PageHeader
        title="Users"
        subtitle={`${users.length} people have access to this workspace`}
        actions={
          <Button onClick={() => setInviting(true)}>
            <Plus aria-hidden />
            Invite user
          </Button>
        }
      />
      <div className="mb-4 flex flex-wrap gap-3">
        <Input
          className="max-w-72"
          type="search"
          placeholder="Search name or email"
          aria-label="Search users"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setPage(1);
          }}
        />
        <Select
          className="max-w-40"
          aria-label="Role"
          value={role}
          onChange={(event) => {
            setRole(event.target.value);
            setPage(1);
          }}
        >
          <option value="">All roles</option>
          {roles.map((entry) => (
            <option key={entry}>{entry}</option>
          ))}
        </Select>
      </div>
      <DataTable
        label="Users"
        columns={columns}
        rows={matches}
        rowKey={(user) => user.id}
        defaultSort={{ key: "name", direction: "ascending" }}
        page={Math.min(page, pageCount)}
        pageSize={PAGE_SIZE}
        empty="No user matches these filters."
      />
      <div className="mt-4">
        <Pagination page={Math.min(page, pageCount)} pageCount={pageCount} onChange={setPage} />
      </div>

      <InviteDialog
        open={inviting}
        users={users}
        onClose={() => setInviting(false)}
        onInvite={(user) => {
          setUsers([...users, user]);
          setInviting(false);
          toast({ title: "Invitation sent", description: user.email, tone: "success" });
        }}
      />
      <Dialog
        open={removing !== null}
        onClose={() => setRemoving(null)}
        title={`Remove ${removing?.name}?`}
        footer={
          <>
            <Button variant="secondary" onClick={() => setRemoving(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={() => removing && remove(removing)}>
              Remove user
            </Button>
          </>
        }
      >
        They lose access immediately. You can invite them again later.
      </Dialog>
    </>
  );
}

function InviteDialog({
  open,
  users,
  onClose,
  onInvite,
}: {
  open: boolean;
  users: User[];
  onClose: () => void;
  onInvite: (user: User) => void;
}) {
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email")).trim();
    const problem = checkInvite(email, users);
    setError(problem);
    if (!problem) onInvite(invitedUser(email, form.get("role") as Role, users));
  }

  return (
    <Dialog
      open={open}
      onClose={() => {
        setError("");
        onClose();
      }}
      title="Invite user"
      footer={
        <Button type="submit" form="invite">
          Send invitation
        </Button>
      }
    >
      <form id="invite" noValidate className="grid gap-4" onSubmit={submit}>
        <Field label="Email" required error={error}>
          <Input name="email" type="email" autoComplete="off" />
        </Field>
        <Field label="Role" hint="Can be changed at any time.">
          <Select name="role" defaultValue="Viewer">
            {roles.map((entry) => (
              <option key={entry}>{entry}</option>
            ))}
          </Select>
        </Field>
      </form>
    </Dialog>
  );
}
