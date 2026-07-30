import React, { useEffect, useState } from "react";
import { Heading2 } from "../../components/Typography";
import Table from "../../components/TableComponents";
import { FiEdit, FiEye, FiTrash2 } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { collection, deleteDoc, doc, getDocs } from "firebase/firestore";
import { db } from "../../firebase/firebase";
import { showError, showSuccess } from "../../components/Toast";
import { Button } from "../../components/Button";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const columns = [
    {
      key: "image",
      label: "Image",
      render: (row) => (
        <img
          src={row.image}
          alt={row.title}
          className="w-14 h-14 rounded-lg object-cover"
        />
      ),
    },
    {
      key: "title",
      label: "Title",
    },
    {
      key: "description",
      label: "Description",
      render: (row) =>
        row.description?.length > 40
          ? row.description.substring(0, 40) + "..."
          : row.description,
    },
    {
      key: "date",
      label: "Date",
    },
    {
      key: "time",
      label: "Time",
    },
    {
      key: "location",
      label: "Location",
    },
    {
      key: "country",
      label: "Country",
    },
    {
      key: "status",
      label: "Status",
    },
    
  ];

  const fetchEvents = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "events"));

      const eventsList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setEvents(eventsList);
    } catch (error) {
      console.log("Error fetching events:", error);
    } finally {
      setLoading(false);
    }
  };
  const deleteEvent = async (id) => {
      const confirmDelete = window.confirm(
        "Are you sure you want to delete this event?",
      );
  
      if (!confirmDelete) return;
  
      try {
        await deleteDoc(doc(db, "events", id));
        showSuccess("events deleted successfully!");
        navigate("/events");
        useEffect();
      } catch (error) {
        console.log(error);
        showError("Failed to delete events.");
      }
    };
  useEffect(() => {
    fetchEvents();
  }, []);
  
  

  if (loading) {
    return (
      <div className="p-6">
        <Heading2 text="Events" />
        <p className="mt-5">Loading events...</p>
      </div>
    );
  }

  return (
    <div className="p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <Heading2 text="Events" />

          <Link to="/addevents">
            <Button title="Add Events" color="primary" />
          </Link>
        </div> 

      <Table
        columns={columns}
        data={events}
        renderActions={(row) => (
          <>
            <button
              onClick={() => navigate(`/events/${row.id}`)}
              className="p-2 bg-primary rounded text-white hover:bg-primary-light"
            >
              <FiEye />
            </button>
            <button
              onClick={() =>
                navigate(`/editproduct/${row.id}`, { state: { product: row } })
              }
              className="p-2 bg-blue-100 rounded text-blue-600 hover:bg-blue-200"
            >
              <FiEdit />
            </button>

            <button
              onClick={() => deleteEvent(row.id)}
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
