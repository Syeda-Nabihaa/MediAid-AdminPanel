import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { db } from "../../firebase/firebase";
import { doc, getDoc } from "firebase/firestore";
import Loader from "../../components/Loader";
import { Heading2, ParagraphText } from "../../components/Typography";
import { Button } from "../../components/Button";
import { InfoCard } from "../../components/Cards";
import { FiEdit, FiTrash2 } from "react-icons/fi";

export default function EventsDetails() {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const fetchEvents = async () => {
    setLoading(true);
    try {
      const docRef = doc(db, "events", id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setEvent({ id: docSnap.id, ...docSnap.data() });
        console.log(event);
      } else {
        console.log("event not found");
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  const deleteEvent = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this Event?",
    );

    if (!confirmDelete) return;

    try {
      await deleteDoc(doc(db, "events", id));
      showSuccess("Event deleted successfully!");
      navigate("/events");
      fetchEvents();
    } catch (error) {
      console.log(error);
      showError("Failed to delete Event.");
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [id]);
  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center h-64">
        <Loader />
      </div>
    );
  }
  return (
    <div className="bg-white rounded-3xl shadow-lg p-8">
      <div className="grid lg:grid-cols-3 gap-10">
        {/* Left */}

        <div>
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-105 rounded-2xl object-cover"
          />
        </div>

        {/* Right */}

        <div className="lg:col-span-2">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold">{event.title}</h1>

              <span
                className={`inline-block mt-4 px-4 py-2 rounded-full text-sm font-semibold
                        ${
                          event.status === "Upcoming"
                            ? "bg-green-100 text-green-700"
                            : event.status === "Completed"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-red-100 text-red-700"
                        }`}
              >
                {event.status}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mt-10">
            <InfoCard title="Date" value={event.date} />
            <InfoCard title="Time" value={event.time} />
            <InfoCard title="Location" value={event.location} />
            <InfoCard title="Country" value={event.country} />
            <a href={event.link} target="_blank">
            <InfoCard title="Link" value={event.link} />
            </a>
          </div>

          <div className="mt-10">
            <Heading2 text="Description" />

            <ParagraphText text={event.description} className="mt-5 " />
            {/* <p className="mt-4 text-gray-600 leading-8">
                    {event.description}
                </p> */}
          </div>

          <div className="flex gap-4 mt-10">
            <Button
              onClick={() => {
                navigate(`/editevent/${event.id}`, {
                  state: { event },
                });
              }}
              color="primary"
              title={
                <span className="flex items-center justify-center gap-2">
                  <FiEdit />
                  Edit Event
                </span>
              }
            />

            <Button
              color="danger"
              onClick={() => deleteEvent(event.id)}
              title={
                <span className="flex items-center justify-center gap-2">
                  <FiTrash2 />
                  Delete Event
                </span>
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}
