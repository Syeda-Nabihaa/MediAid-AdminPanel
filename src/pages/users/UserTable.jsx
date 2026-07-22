import { collection, getDocs } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { db } from "../../firebase/firebase";
import { FiEdit, FiEye, FiTrash2 } from "react-icons/fi";
import Table from "../../components/TableComponents";
import { Button } from "../../components/Button";
import { Heading2 } from "../../components/Typography";
import { Link, useNavigate } from "react-router-dom";

export default function UserTable() {
  const [user, setUser] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const columns = [
    {
      key: "name",
      label: "User Name",
    },
    {
      key: "email",
      label: "Email",
    },
    {
      key: "address",
      label: "Address",
        render: (row) => (
      <div className="max-w-xs truncate" title={row.location?.address}>
        {row.location?.address || "N/A"}
      </div>
    ),
    },

    {
      key: "Enumber1",
      label: "EmergencyContact1 ",
       render: (row) =>
      row.emergencyContacts?.[0]
        ? `${row.emergencyContacts[0].name} (${row.emergencyContacts[0].phone})`
        : "N/A",
    },
    {
      key: "Enumber2",
      label: "EmergencyContact2 ",
       render: (row) =>
      row.emergencyContacts?.[1]
        ? `${row.emergencyContacts[1].name} (${row.emergencyContacts[1].phone})`
        : "N/A",
    },
  ];
  const fetchUser = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "User"));

      const userList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setUser(userList);
      // setFilteredProducts(userList);
    } catch (error) {
      console.log("Error fetching user:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchUser();
  }, []);
  return (
    <div className="p-6">
      <div className="mb-5 ">
        <Heading2 text="Users" />
      </div>
      <Table
        Link={`/user/${user.id}`}
        columns={columns}
        data={user}
        renderActions={(row) => (
          <>
            <button
              onClick={() => navigate(`/user/${row.id}`)}
              className="p-2 bg-primary rounded text-white hover:bg-primary-light"
            >
              <FiEye />
            </button>

            <button
              // onClick={() =>
              //   navigate(`/editproduct/${row.id}`, { state: { product: row } })
              // }
              className="p-2 bg-blue-100 rounded text-blue-600 hover:bg-blue-200"
            >
              <FiEdit />
            </button>

            <button
              // onClick={() => deleteProduct(row.id)}
              className="p-2 bg-red-100 rounded text-red-600 hover:bg-red-200"
            >
              <FiTrash2 />
            </button>
          </>
        )}
      />
    </div>
  );
}
