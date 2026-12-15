import { use } from "react";
import UserCard from "./UserCard";

function Users({ userDataPromise }) {
  const users = use(userDataPromise);

  console.log(users);

  return (
    <div>
      <h2>Users: {users.length}</h2>

      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}

export default Users;